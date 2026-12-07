import { PageLayout } from "../../components/PageLayout.tsx";
import { Picture } from "../../components/Picture.tsx";
import { photos } from "../../data/photos.ts";
import { INSTAGRAM } from "../../data/site.ts";
import { link } from "../../links.ts";

export function AboutPage() {
	return (
		<PageLayout id="about" lead="A community asset underneath the Westway.">
			<Picture
				photo={photos.wide}
				sizes="(min-width: 900px) 60vw, 100vw"
				priority
				className="page__image"
			/>
			<dl className="facts">
				<dt>Then</dt>
				<dd>1996 – Derelict land underneath the Westway</dd>
				<dt>Now</dt>
				<dd>A community asset underneath the Westway</dd>
			</dl>

			<h2>BAYSIXTY6 Skate Park</h2>
			<p>
				Since 1996, when plans were first drawn up for a Skate Park to improve use of derelict land
				on Bay 66 &amp; 65 underneath the Westway, the A40, in London’s North Kensington, the
				operators have worked with the local community to provide and deliver improving services and
				facilities promoting and furthering Skateboarding as an urban sport.
			</p>
			<p>
				<strong>
					BAYSIXTY6 operates as a not-for-profit and is applying for charity registration.
				</strong>
			</p>
			<p>
				Our goals are to develop further our subsidies and{" "}
				<a href={link("/skate-academy/")}>teaching programmes</a>, maintain and develop our
				public/private partnerships, continue to provide children, youth and people of all ages and
				backgrounds top class sporting and recreational facilities where they can mix and socialise
				in a safe, supervised environment, whilst experiencing on-going learning of new skills to
				challenge themselves further.
			</p>
			<p>
				The benefits of our subsidies and programmes are of course not just financial in nature.
				From the obvious lifelong benefits of engaging in sport to the additional support provided
				to parents and schools, local youth are off the streets, personal improvement, camaraderie
				and mentoring are all at play whilst kids of all ages, backgrounds and means socialise with
				each other forming solid social bonds.
			</p>
			<p>
				<a href={link("/charity/")}>Find out more about our community work</a>
			</p>

			<h2>Our teaching</h2>
			<ul>
				<li>
					<a href={link("/skate-academy/")}>BAYSIXTY6 Skate Academy</a>: learn to skateboard
				</li>
				<li>
					<a href={link("/product/beginners-only/")}>Book a Beginners Only session</a>
				</li>
				<li>
					<a href={link("/product/one-to-one-skateboard-lesson/")}>
						Book a One to One Skateboard Lesson
					</a>
				</li>
				<li>
					<a href={link("/meet-our-instructors/")}>Meet our instructors</a>
				</li>
			</ul>

			<p>
				Proudly supporting skateboarding all year round from the heart of West London.{" "}
				<a href={INSTAGRAM}>Follow @baysixty6_skatepark on Instagram</a>.
			</p>
		</PageLayout>
	);
}
