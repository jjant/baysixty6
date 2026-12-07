import { useActionState, useId, useState } from "react";
import { type BookingSlug, bookable, officialUrl } from "../data/bookings.ts";
import { ACCOUNT_LINKS } from "../data/site.ts";
import { useOpenBasket } from "../hooks/useBasket.ts";
import { useLondonNow } from "../hooks/useLondonNow.ts";
import { basketStore, MAX_PEOPLE } from "../lib/basket.ts";
import { formatPrice } from "../lib/money.ts";
import {
	BOOKING_WINDOW_DAYS,
	bookableDates,
	type Occurrence,
	sampleAvailability,
	slotsOn,
} from "../lib/schedule.ts";
import {
	type CalendarDate,
	formatDate,
	formatRange,
	isoDate,
	type LondonNow,
	type Minutes,
} from "../lib/time.ts";

interface Choice {
	readonly date: string;
	readonly start: Minutes;
}

interface StepperProps {
	readonly label: string;
	readonly hint: string;
	readonly value: number;
	readonly min: number;
	readonly max: number;
	readonly onChange: (value: number) => void;
}

function Stepper({ label, hint, value, min, max, onChange }: StepperProps) {
	const id = useId();
	return (
		<div className="stepper">
			<span id={id} className="stepper__label">
				{label}
				<small>{hint}</small>
			</span>
			{/* biome-ignore lint/a11y/useSemanticElements: a fieldset here would nest inside the form's other groups for no gain */}
			<div className="stepper__control" role="group" aria-labelledby={id}>
				<button
					type="button"
					aria-label={`Fewer: ${label}`}
					disabled={value <= min}
					onClick={() => onChange(value - 1)}
				>
					−
				</button>
				<output aria-live="polite">{value}</output>
				<button
					type="button"
					aria-label={`More: ${label}`}
					disabled={value >= max}
					onClick={() => onChange(value + 1)}
				>
					+
				</button>
			</div>
		</div>
	);
}

function DatePicker({
	dates,
	selected,
	onSelect,
}: {
	dates: readonly CalendarDate[];
	selected: string;
	onSelect: (date: string) => void;
}) {
	return (
		<fieldset className="choices">
			<legend>Date</legend>
			<div className="choices__grid choices__grid--dates">
				{dates.map((date) => {
					const value = isoDate(date);
					return (
						<label key={value} className="choice">
							<input
								type="radio"
								name="date"
								value={value}
								checked={value === selected}
								onChange={() => onSelect(value)}
							/>
							<span>
								<small>{formatDate(date, "weekdayShort")}</small>
								<strong>{date.day}</strong>
								<small>{formatDate(date, "monthShort")}</small>
							</span>
						</label>
					);
				})}
			</div>
		</fieldset>
	);
}

function TimePicker({
	slots,
	selected,
	onSelect,
}: {
	slots: readonly Occurrence[];
	selected: Minutes;
	onSelect: (start: Minutes) => void;
}) {
	return (
		<fieldset className="choices">
			<legend>Time</legend>
			<div className="choices__grid">
				{slots.map((slot) => (
					<label key={slot.start} className="choice choice--time">
						<input
							type="radio"
							name="start"
							value={slot.start}
							checked={slot.start === selected}
							onChange={() => onSelect(slot.start)}
						/>
						<span>
							<strong>{formatRange(slot.start, slot.end)}</strong>
							<small>{sampleAvailability(slot)} available</small>
						</span>
					</label>
				))}
			</div>
		</fieldset>
	);
}

function Form({ slug, now }: { slug: BookingSlug; now: LondonNow }) {
	const item = bookable(slug);
	const openBasket = useOpenBasket();
	const [choice, setChoice] = useState<Choice | null>(null);
	const [people, setPeople] = useState(1);
	const [guests, setGuests] = useState(0);

	const dates = bookableDates(slug, now);
	// Fall back to the first open date and slot: an earlier pick may have slipped into the past.
	const date = dates.find((candidate) => isoDate(candidate) === choice?.date) ?? dates[0];
	const slots = date ? slotsOn(slug, date, now) : [];
	const slot = slots.find((candidate) => candidate.start === choice?.start) ?? slots[0];

	const [added, addToBasket] = useActionState((): string | null => {
		if (!date || !slot) return null;
		basketStore.add({
			slug,
			date: isoDate(date),
			start: slot.start,
			end: slot.end,
			people,
			guests,
		});
		return `${item.title}, ${formatDate(date, "full")}`;
	}, null);

	if (!date || !slot) {
		return (
			<p className="panel__empty">
				Nothing left to book in the next {BOOKING_WINDOW_DAYS} days.{" "}
				<a href={officialUrl(slug)}>Check baysixty6.com</a>.
			</p>
		);
	}

	const left = sampleAvailability(slot);
	const maxPeople = item.guests ? 1 : Math.min(MAX_PEOPLE, left);
	const count = Math.min(people, maxPeople);
	const total = item.price * count + (item.guests?.price ?? 0) * guests;

	return (
		<form action={addToBasket} className="panel__form">
			<DatePicker
				dates={dates}
				selected={isoDate(date)}
				onSelect={(value) => setChoice({ date: value, start: slot.start })}
			/>
			{slots.length > 1 ? (
				<TimePicker
					slots={slots}
					selected={slot.start}
					onSelect={(start) => setChoice({ date: isoDate(date), start })}
				/>
			) : (
				<p className="panel__slot">
					<strong>{formatRange(slot.start, slot.end)}</strong>
					<span>{left} available</span>
				</p>
			)}
			{item.guests ? (
				<Stepper
					label="Guests"
					hint={`${formatPrice(item.guests.price)} each, up to ${item.guests.max}`}
					value={guests}
					min={0}
					max={item.guests.max}
					onChange={setGuests}
				/>
			) : (
				<Stepper
					label="People"
					hint={`${formatPrice(item.price)} each`}
					value={count}
					min={1}
					max={maxPeople}
					onChange={setPeople}
				/>
			)}
			<p className="panel__total">
				<span>Total</span>
				<strong>{formatPrice(total)}</strong>
			</p>
			<button type="submit" className="button button--wide">
				Add to Basket
			</button>
			<p className="panel__added" role="status">
				{added && (
					<>
						Added: {added}.{" "}
						<button type="button" className="link-button" onClick={openBasket}>
							View basket
						</button>
					</>
				)}
			</p>
		</form>
	);
}

/** Price, date, time and number of people for one bookable session or lesson. */
export function BookingPanel({ slug }: { slug: BookingSlug }) {
	const item = bookable(slug);
	const now = useLondonNow();

	return (
		<div className="panel" style={{ "--session-colour": item.colour }}>
			<p className="panel__price">
				{item.priceIsFrom && <small>From</small>}
				<strong>{formatPrice(item.price)}</strong>
				<small>per person</small>
			</p>
			{item.doorPrice !== undefined && (
				<p className="panel__door">Unbooked ‘at the door’ {formatPrice(item.doorPrice)}</p>
			)}
			<p className="panel__when">{item.when}</p>
			{now === null ? (
				// The prerendered page cannot know today's date; dates appear once the script runs.
				<p className="panel__empty panel__empty--pending">
					Loading dates. Without JavaScript, <a href={officialUrl(slug)}>book on baysixty6.com</a>.
				</p>
			) : (
				<Form slug={slug} now={now} />
			)}
			<p className="panel__members">
				Booking is for members. <a href={ACCOUNT_LINKS.signIn}>Sign In</a> or{" "}
				<a href={ACCOUNT_LINKS.join}>Join Now</a>, it’s free.
			</p>
		</div>
	);
}
