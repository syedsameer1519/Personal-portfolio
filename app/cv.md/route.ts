export const dynamic = "force-static";

import { education, experience, profile, projects, skillGroups } from "@/data/site";

function block(lines: string[]) {
  return lines.filter(Boolean).join("\n");
}

export function GET() {
  const skills = skillGroups
    .map((group) => `${group.label}: ${group.items.join(", ")}`)
    .join("\n");

  const body = block([
    `# ${profile.name}`,
    profile.role,
    "",
    profile.location,
    `GitHub: ${profile.github}`,
    `LinkedIn: ${profile.linkedin}`,
    "",
    "## Selected studies",
    ...projects.flatMap((project) => [
      "",
      `### ${project.title}`,
      project.kind,
      project.summary,
      project.stack.join(", "),
    ]),
    "",
    "## Experience",
    ...experience.flatMap((item) => [
      "",
      `### ${item.title}`,
      [item.subtitle, item.dates].filter(Boolean).join(" · "),
      item.summary ?? "",
    ]),
    "",
    "## Education",
    ...education.flatMap((item) => [
      "",
      `### ${item.title}`,
      [item.subtitle, item.dates].filter(Boolean).join(" · "),
      item.summary ?? "",
    ]),
    "",
    "## Skills",
    "",
    skills,
    "",
  ]);

  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Disposition": 'attachment; filename="cv.md"',
    },
  });
}
