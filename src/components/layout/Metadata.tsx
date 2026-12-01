import { useEffect } from "react";
import { profile } from "../../config/profile";

export function Metadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  const site = profile.siteUrl;
  const canonical =
    site && URL.canParse(site) ? new URL(path, site).href : undefined;

  useEffect(() => {
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", description);
  }, [description]);

  return (
    <>
      <title>{`${title} | ${profile.name}`}</title>
      {canonical && <link rel="canonical" href={canonical} />}
    </>
  );
}
