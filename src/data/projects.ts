export interface Project {
  id: string;
  title: string;
  logline: string;
  role: string;
  tools: string[];
  year: string;
  category: string;
  thumbnail: string;
  previewClip: string;
  driveFileId: string;
  driveShareUrl: string;
}

export const SHOWREEL_DRIVE = {
  fileId: "1O_-RAM5S8HFJ9zDrAbcWxb8gqo9_4lO4",
  shareUrl:
    "https://drive.google.com/file/d/1O_-RAM5S8HFJ9zDrAbcWxb8gqo9_4lO4/view?usp=sharing",
  previewUrl:
    "https://drive.google.com/file/d/1O_-RAM5S8HFJ9zDrAbcWxb8gqo9_4lO4/preview",
};

export const PROJECTS: Project[] = [
  {
    id: "chronicles-of-the-ancient-gods",
    title: "Chronicles Of The Ancient Gods",
    logline:
      "AI-generated mythology web series bringing ancient deities, colossal realms, and mythic tension to life with cinematic pacing.",
    role: "AI Film Director · Editor · Motion Graphics",
    tools: ["Seedance", "Nano Banana", "Premiere Pro", "After Effects"],
    year: "2026",
    category: "AI Mythology Web Series",
    thumbnail: "/ui/thumb-chronicles.webp",
    previewClip: "/ui/preview-chronicles.mp4",
    driveFileId: "1DHwvRccOty1e_Y-kNQgZF_Sgg0DruoSj",
    driveShareUrl:
      "https://drive.google.com/file/d/1DHwvRccOty1e_Y-kNQgZF_Sgg0DruoSj/view?usp=sharing",
  },
  {
    id: "agimat-the-awakening",
    title: "AGIMAT",
    logline:
      "Original sci-fi film fantasy blending Filipino mysticism with futuristic world-building, atmospheric VFX, and razor-sharp editorial craft.",
    role: "Creator · AI Film Director · Lead Editor",
    tools: ["Seedance", "ComfyUI", "Premiere Pro", "After Effects"],
    year: "2026",
    category: "Original Sci-Fi Fantasy",
    thumbnail: "/ui/thumb-agimat.webp",
    previewClip: "/ui/preview-agimat.mp4",
    driveFileId: "13xkFxBQKxuQq8d7e_GjdE6BwkQHP9TlV",
    driveShareUrl:
      "https://drive.google.com/file/d/13xkFxBQKxuQq8d7e_GjdE6BwkQHP9TlV/view?usp=sharing",
  },
  {
    id: "mothers-love-youtube",
    title: "She Didn't Understand Her Mother's Love... Until She Became One",
    logline:
      "Emotion-driven YouTube narrative and short-form storytelling edit crafted for deep audience retention and rhythmic beat precision.",
    role: "Video Editor · Story Structure · Sound Design",
    tools: ["Premiere Pro", "After Effects", "Audition", "Color Grading"],
    year: "2025",
    category: "YouTube & Short-Form",
    thumbnail: "/ui/thumb-mother.webp",
    previewClip: "/ui/preview-mother.mp4",
    driveFileId: "1yzAHoO1nDzs-xVp_ZHPsSWr7cDBPLyJM",
    driveShareUrl:
      "https://drive.google.com/file/d/1yzAHoO1nDzs-xVp_ZHPsSWr7cDBPLyJM/view?usp=sharing",
  },
  {
    id: "papi-mundo-sa-laing-kinabuhi",
    title: "Papi Mundo x Jah- AL sonz - Sa Laing Kinabuhi (Official Video)",
    logline:
      "Official music video cut featuring kinetic transitions, atmospheric visual grade, and beat-locked editorial storytelling.",
    role: "Director · Video Editor · Motion Graphics",
    tools: ["Premiere Pro", "After Effects", "DaVinci Resolve", "VFX"],
    year: "2025",
    category: "Commercial & Music Video",
    thumbnail: "/ui/thumb-kinabuhi.webp",
    previewClip: "/ui/preview-kinabuhi.mp4",
    driveFileId: "1wx0o63yFEi8oMs9dL5R5AMTd3FYRyYOT",
    driveShareUrl:
      "https://drive.google.com/file/d/1wx0o63yFEi8oMs9dL5R5AMTd3FYRyYOT/view?usp=sharing",
  },
];
