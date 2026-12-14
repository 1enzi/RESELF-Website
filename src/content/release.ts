export type ReleaseStatus = "development" | "beta" | "released";
export type DownloadLink = {
  platform: "android" | "ios" | "web";
  kind: "google-play" | "app-store" | "apk" | "github" | "web";
  label: string;
  url: string;
};
export type ReleaseConfig = {
  status: ReleaseStatus;
  version?: string;
  links: DownloadLink[];
};
export const release: ReleaseConfig = { status: "development", links: [] };
export const statuses = {
  development: "В разработке",
  beta: "Бета-версия",
  released: "Релиз",
};
export function secureLink(value?: string) {
  if (!value || !/^https:\/\//i.test(value)) return;
  try {
    const url = new URL(value);
    if (url.hostname.includes(".") && !url.username && !url.password)
      return url.href;
  } catch {
    return;
  }
}
