import { PageLayout } from "../../components/PageLayout.tsx";
import { bookable } from "../../data/bookings.ts";
import { PHONE } from "../../data/site.ts";
import { formatPrice } from "../../lib/money.ts";
import { href } from "../../routes.ts";

export function RulesPage() {
	return (
		<PageLayout id="rules" lead="Need to know: we keep the rules simple.">
			<p>
				So we won’t keep you, but rules are rules. Just please try and make sure that you stick to
				them.
			</p>
			<ul>
				<li>
					Helmets are to be worn by inline skaters, BMX and scooter riders at all times, no
					exceptions during normal sessions.{" "}
					<strong>BAYSIXTY6 recommends all users of the park wear helmets.</strong>
				</li>
				<li>
					We do also recommend that you wear more protection for your safety. Be considerate on the
					larger ramps: wait your turn and don’t drop in when anyone else is on there.
				</li>
				<li>
					Make sure to put your valuables in the lockers provided to keep them safe. We will not be
					held responsible for any lost items.
				</li>
				<li>Look out for other skaters around you.</li>
				<li>Put litter in the bins provided.</li>
				<li>Smoking or the consumption of alcohol is not permitted at BAYSIXTY6.</li>
			</ul>
			<p>
				Last of all, please respect the park and everyone there. We all skate here, so treat others
				as you’d like to be treated yourself.
			</p>

			<h2>Beginners</h2>
			<p>
				<a href={href({ name: "booking", slug: "beginners-only" })}>Beginners Only sessions</a> are
				on Saturday and Sunday from 10am to 12pm and entry is{" "}
				{formatPrice(bookable("beginners-only").price)}. There are Group Lessons in every Beginners’
				session and staff are on hand to give tips and advice. If you’re a first timer, remember to
				report to a member of staff for an induction.
			</p>
			<p>Wearing a helmet is compulsory in Beginner Sessions.</p>
			<p>
				Minimum age 7 or at management discretion. Please contact us directly at the park on{" "}
				<a href={PHONE.href}>{PHONE.label}</a>.
			</p>

			<h2>BMX policy</h2>
			<p>
				For health and safety reasons, we are forced to restrict BMX access and helmets are
				compulsory.
			</p>
			<ul>
				<li>
					Bikes are only allowed in the park if there are already less than 50 people, subject to
					management’s discretion.
				</li>
				<li>
					BMX riders are allowed use of the park on Tuesday nights between 6pm and 10pm, and on
					Sundays between 6pm and 9pm.
				</li>
				<li>Park management reserves the right to limit the number of BMXers at any time.</li>
				<li>
					All BMX bikes must have brakes and plastic pegs. Bikes with wheels over 24” are not
					suitable.
				</li>
				<li>Brakes are not required and limitations on numbers do not apply on Tuesday nights.</li>
			</ul>

			<h2>Scooter policy</h2>
			<p>
				For your safety only professional scooters are admitted, helmets must be worn and no pegs
				are allowed. Scooters are not permitted on Wednesdays, 6pm to 10pm.
			</p>
			<p className="fine-print">
				Professional scooters are purpose built trick scooters with the relevant strength and
				features necessary to ride ramps and obstacles. For the avoidance of doubt, children’s
				polymer scooters do not qualify.
			</p>

			<h2>Skateboard policy</h2>
			<p>We do not allow Long, Penny or Electric boards.</p>

			<h2>Protection!</h2>
			<p>
				It’s easy to hurt yourself at a skatepark. Therefore the more protection you wear, the less
				likely it is that you will hurt yourself. So think about it: what’s cooler, a few pads or a
				fibreglass cast and the inability to roll for months?
			</p>
			<p>
				There is always a trained first-aider on duty at the park, but remember skate parks are
				hazardous places and BAYSIXTY6 cannot be held responsible for any injuries. BAYSIXTY6
				reserves the right to demand helmet wear if deemed necessary for individuals.
			</p>

			<h2>Stay hydrated!</h2>
			<p>
				It’s very important to stay hydrated while using the park. Not only can it affect your
				skating, but it also puts you at greater risk of hurting yourself. Please make sure,
				especially through the hot summer months, that you have plenty to drink. If you skate a full
				session, you should drink at least a litre of water. If you sweat a lot, you should drink
				more.
			</p>
			<p>Enjoy!</p>
		</PageLayout>
	);
}
