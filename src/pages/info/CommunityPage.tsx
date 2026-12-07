import { PageLayout } from "../../components/PageLayout.tsx";
import { link } from "../../links.ts";

const CHARITABLE_OBJECTS = [
	"To further the prospects of all, and in particular children and youth, engaging them through urban sport, providing a safe and secure environment with staffed and managed skate park facilities.",
	"To further the education of allcomers in the art of skateboarding through use of, but not limited to, beginners sessions, individual and group lessons, physical education lessons for schools, after school clubs, demonstrations and events.",
	"To provide membership entry subsidies to less financially able members of the community in order that they too can participate, either for sport, leisure or recreation.",
	"To keep our services access fees as low as our delivery costs permit and wherever possible provide them for free.",
	"To recognise and provide for all persons regardless of creed, colour, background, disability or persuasion.",
	"To create a positive environment, foster personal development and where possible provide mentorship for allcomers.",
	"To reduce anti-social behaviour and increase opportunities for those at risk of social exclusion.",
	"To provide local employment and volunteering opportunities.",
	"To be an asset to the local communities in which we operate as well as the wider skateboarding community.",
] as const;

export function CommunityPage() {
	return (
		<PageLayout
			id="community"
			lead="BAYSIXTY6 operates as a not-for-profit and is applying for charity registration."
		>
			<p>
				Our goals are to develop further our subsidies and{" "}
				<a href={link("/skate-academy/")}>teaching programmes</a>, maintain and develop our
				public/private partnerships, continue to provide children, youth and people of all ages and
				backgrounds top class sporting and recreational facilities where they can mix and socialise
				in a safe, supervised environment whilst experiencing on-going learning of new skills to
				challenge themselves further.
			</p>
			<p>
				<strong>
					BAYSIXTY6 Skate Park has a direct impact on the local communities in which it serves:
					Royal Borough of Kensington and Chelsea, Hammersmith and Fulham, Brent and Westminster.
				</strong>
			</p>
			<p>
				The benefits of our subsidies and programmes are of course not just financial in nature.
				From the obvious lifelong benefits of engaging in sport to the additional support provided
				to parents and schools, local youth are off the streets, personal improvement, camaraderie
				and mentoring are all at play whilst kids of all ages, backgrounds and means socialise with
				each other forming solid social bonds, learning and developing a range of new skills,
				respect for themselves and those around them.
			</p>

			<h2>BAYSIXTY6 charitable objects</h2>
			<ol className="numbered">
				{CHARITABLE_OBJECTS.map((object) => (
					<li key={object}>{object}</li>
				))}
			</ol>

			<p>
				<a className="button" href={link("/find-us/prices/")}>
					Our prices
				</a>{" "}
				<a className="button button--light" href={link("/about/")}>
					About BAYSIXTY6
				</a>
			</p>
		</PageLayout>
	);
}
