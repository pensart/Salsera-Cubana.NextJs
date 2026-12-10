import type {Metadata} from "next";
import HomeCourses from "@/components/HomeCourses";
import HomeCoursesPoster from "@/components/HomeCoursesPoster";
import HomeHero from "@/components/HomeHero";
import {pageMetadata} from "@/lib/metadata";
import {Team} from "@/components/Sections/Team";
import {getTeamSection} from "@/lib/team";

export const metadata: Metadata = pageMetadata({title: "Home", path: "/"});

export default async function HomePage() {
    const team = await getTeamSection();

    return (
        <>
            <HomeHero/>
            <HomeCoursesPoster/>
            <HomeCourses/>
            {team && team.members.length > 0 && (
                <Team kicker="Team"
                      title={team.title}
                      highlight={team.subtitle ?? undefined}
                      copy={team.description ?? undefined}
                      members={team.members.map((member) => ({
                          name: member.name,
                          role: member.role ?? undefined,
                          image: member.image.url,
                      }))}/>
            )}
        </>
    );
}
