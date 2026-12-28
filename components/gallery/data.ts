// Gallery media scraped from https://tharwaniinfrastructures.com/gallery.html
// (images are hot-linked from the live site, same as other sections).

export type ProjectId = "palacia" | "imperial" | "nakshatra" | "millenia";

export type GalleryItem = {
  type: "image" | "video";
  src: string; // thumbnail/poster URL
  alt: string;
  project: ProjectId;
  videoId?: string;
};

const SITE = "https://www.tharwaniinfrastructures.com/";

export const PROJECTS: { id: ProjectId; label: string }[] = [
  { id: "palacia", label: "Vedant Palacia" },
  { id: "imperial", label: "Vedant Imperial" },
  { id: "nakshatra", label: "Vedant Nakshatra" },
  { id: "millenia", label: "Vedant Millenia" },
];

export const PROJECT_LABEL: Record<ProjectId, string> = {
  palacia: "Vedant Palacia",
  imperial: "Vedant Imperial",
  nakshatra: "Vedant Nakshatra",
  millenia: "Vedant Millenia",
};

const IMAGE_PATHS: Record<ProjectId, string[]> = {
  palacia: [
    "gallery/palacia/tn-42.jpg",
    "gallery/palacia/tn-43.jpg",
    "image/palacia/img/1.jpg",
    "image/palacia/img/2.jpg",
    "image/palacia/img/2a.jpg",
    "image/palacia/img/2b.jpg",
    "image/palacia/img/3.jpg",
    "image/palacia/img/4.jpg",
    "image/palacia/img/5.jpg",
    "image/palacia/img/6.jpg",
    "image/palacia/img/7.jpg",
    "image/palacia/img/8.jpg",
    "image/palacia/img/9.jpg",
    "image/palacia/img/10.jpg",
    "image/palacia/img/11.jpg",
    "image/palacia/img/12.jpg",
    "gallery/palacia/img-14.jpg",
    "gallery/palacia/img-15.jpg",
    "gallery/palacia/img-16.jpg",
    "gallery/palacia/img-17.jpg",
    "gallery/palacia/img-18.jpg",
    "gallery/palacia/img-19.jpg",
    "gallery/palacia/img-20.jpg",
    "gallery/palacia/img-21.jpg",
    "gallery/palacia/img-22.jpg",
    "gallery/palacia/img-23.jpg",
    "gallery/palacia/img-24.jpg",
    "gallery/palacia/img-25.jpg",
    "gallery/palacia/img-26.jpg",
    "gallery/palacia/img-27.jpg",
    "gallery/palacia/img-12.jpg",
    "gallery/palacia/tn-35.jpg",
    "gallery/palacia/img-31.jpg",
    "gallery/palacia/img-32.jpg",
    "gallery/palacia/img-09.jpg",
    "gallery/palacia/img-01.png",
    "gallery/palacia/img-03.jpg",
    "gallery/palacia/img-02.png",
    "gallery/palacia/img-04.jpg",
    "gallery/palacia/img-33.jpg",
    "gallery/palacia/img-06.jpg",
    "gallery/palacia/tn-34.jpg",
    "gallery/palacia/img-05.jpg",
    "gallery/palacia/img-07.jpg",
    "gallery/palacia/img-08.jpg",
    "gallery/palacia/tn-44.jpg",
    "gallery/palacia/tn-36.jpg",
    "gallery/palacia/tn-37.jpg",
    "gallery/palacia/tn-38.jpg",
    "gallery/palacia/tn-39.jpg",
  ],
  imperial: [
    "gallery/im/d-01.jpg",
    "gallery/im/d-02.jpg",
    "gallery/im/d-03.jpg",
    "gallery/im/d-04.jpg",
    "gallery/im/13.jpg",
    "gallery/im/48.jpg",
    "gallery/im/12.jpg",
    "gallery/im/d-05.jpg",
    "gallery/im/06.jpg",
    "gallery/im/07.jpg",
    "gallery/im/08.jpg",
    "gallery/im/09.jpg",
    "gallery/im/10.jpg",
    "gallery/im/14.jpg",
    "gallery/im/15.jpg",
    "gallery/im/16.jpg",
    "gallery/im/17.jpg",
    "gallery/im/18.jpg",
    "gallery/im/19.jpg",
    "gallery/im/20.jpg",
    "gallery/im/21.jpg",
    "gallery/im/23.jpg",
    "gallery/im/24.jpg",
    "gallery/im/25.jpg",
    "gallery/im/26.jpg",
    "gallery/im/27.jpg",
    "gallery/im/28.jpg",
    "gallery/im/34.jpg",
    "gallery/im/35.jpg",
    "gallery/im/36.jpg",
    "gallery/im/38.jpg",
    "gallery/im/39.jpg",
    "gallery/im/40.jpg",
    "gallery/im/41.jpg",
    "gallery/im/42.jpg",
    "gallery/im/43.jpg",
    "gallery/im/44.jpg",
    "gallery/im/45.jpg",
    "gallery/im/46.jpg",
    "gallery/im/47.jpg",
  ],
  nakshatra: [
    "gallery/na/01.jpg",
    "gallery/na/02.jpg",
    "gallery/na/03.jpg",
    "gallery/na/04.jpg",
    "gallery/na/05.jpg",
    "gallery/na/06.jpg",
    "gallery/na/07.jpg",
    "gallery/na/08.jpg",
    "gallery/na/09.jpg",
    "gallery/na/10.jpg",
    "gallery/na/11.jpg",
    "gallery/na/12.jpg",
    "gallery/na/13.jpg",
    "gallery/na/14.jpg",
    "gallery/na/15.jpg",
    "gallery/na/16.jpg",
    "gallery/na/22.jpg",
    "gallery/na/23.jpg",
    "gallery/na/24.jpg",
    "gallery/na/25.jpg",
    "gallery/na/26.jpg",
    "gallery/na/27.jpg",
    "gallery/na/28.jpg",
    "gallery/na/39.jpg",
    "gallery/na/29.jpg",
    "gallery/na/30.jpg",
    "gallery/na/31.jpg",
    "gallery/na/32.jpg",
    "gallery/na/33.jpg",
    "gallery/na/34.jpg",
    "gallery/na/35.jpg",
    "gallery/na/36.jpg",
    "gallery/na/38.jpg",
    "gallery/na/37.jpg",
    "gallery/na/20.jpg",
    "gallery/na/17.jpg",
  ],
  millenia: [
    "gallery/mi/01.jpg",
    "gallery/mi/02.jpg",
    "gallery/mi/03.jpg",
    "gallery/mi/04.jpg",
    "gallery/mi/11.jpg",
    "gallery/mi/12.jpg",
    "gallery/mi/13.jpg",
    "gallery/mi/14.jpg",
    "gallery/mi/15.jpg",
    "gallery/mi/16.jpg",
    "gallery/mi/17.jpg",
    "gallery/mi/27.jpg",
    "gallery/mi/28.jpg",
    "gallery/mi/29.jpg",
    "gallery/mi/30.jpg",
    "gallery/mi/31.jpg",
    "gallery/mi/32.jpg",
    "gallery/mi/33.jpg",
    "gallery/mi/34.jpg",
    "gallery/mi/35.jpg",
    "gallery/mi/36.jpg",
    "gallery/mi/65.jpg",
    "gallery/mi/54.jpg",
    "gallery/mi/55.jpg",
    "gallery/mi/56.jpg",
    "gallery/mi/57.jpg",
    "gallery/mi/58.jpg",
    "gallery/mi/59.jpg",
    "gallery/mi/60.jpg",
    "gallery/mi/61.jpg",
    "gallery/mi/061.jpg",
    "gallery/mi/62.jpg",
    "gallery/mi/63.jpg",
    "gallery/mi/64.jpg",
    "gallery/mi/07.jpg",
    "gallery/mi/08.jpg",
    "gallery/mi/09.jpg",
    "gallery/mi/40.jpg",
    "gallery/mi/41.jpg",
    "gallery/mi/42.jpg",
    "gallery/mi/43.jpg",
    "gallery/mi/44.jpg",
    "gallery/mi/45.jpg",
    "gallery/mi/46.jpg",
    "gallery/mi/47.jpg",
    "gallery/mi/48.jpg",
    "gallery/mi/49.jpg",
    "gallery/mi/50.jpg",
    "gallery/mi/51.jpg",
    "gallery/mi/52.jpg",
    "gallery/mi/53.jpg",
  ],
};

export const GALLERY_ITEMS: GalleryItem[] = (
  Object.entries(IMAGE_PATHS) as [ProjectId, string[]][]
).flatMap(([project, paths]) =>
  paths.map((path, index) => ({
    type: "image" as const,
    src: `${SITE}${path}`,
    alt: `${PROJECT_LABEL[project]} - gallery image ${index + 1}`,
    project,
  })),
);

const VIDEOS: { id: string; poster: string; project: ProjectId; title: string }[] = [
  { id: "3oBw_Ietr54", poster: "gallery/palacia/video-3.png", project: "palacia", title: "Vedant Palacia walkthrough" },
  { id: "JqchZLZy38c", poster: "image/video-1.jpg", project: "palacia", title: "Vedant Palacia film" },
  { id: "rAFCNx-FAfg", poster: "image/video-2.jpg", project: "palacia", title: "Vedant Palacia highlights" },
  { id: "lZFBUmFInoM", poster: "image/palacia-video.jpg", project: "palacia", title: "Life at Vedant Palacia" },
  { id: "4F52Vv3wkU0", poster: "image/testimonial-1.jpg", project: "palacia", title: "Vedant Palacia client story" },
  { id: "69MNSxMg4mc", poster: "image/testimonial-2.jpg", project: "palacia", title: "Vedant Palacia testimonial" },
  { id: "MKexQyQKM0U", poster: "gallery/im/video-1.jpg", project: "imperial", title: "Welcome to Royal Living at Vedant Imperial" },
  { id: "EpVDq28bFC0", poster: "gallery/im/video-2.jpg", project: "imperial", title: "Vedant Imperial | Life Badlapur Main Hai" },
  { id: "k7G5SDRt3-Y", poster: "gallery/mi/video-2.jpg", project: "imperial", title: "Flats For Sale With All Amenities" },
  { id: "uw_HGsTTA7o", poster: "gallery/na/video-2.jpg", project: "imperial", title: "Vedant Imperial amenities tour" },
  { id: "ng7oLQtJCuc", poster: "gallery/na/video-3.jpg", project: "nakshatra", title: "Vedant Nakshatra | Luxury Homes For Sale" },
  { id: "oDXzljLnL_I", poster: "gallery/mi/video-3.jpg", project: "nakshatra", title: "Vedant Nakshatra | Life Badlapur Main Hai" },
  { id: "MiIiVe2XT9g", poster: "gallery/mi/video-1.jpg", project: "nakshatra", title: "Vedant Nakshatra ~ Your Universe, Badlapur (W)" },
  { id: "IUTz-h-AVlA", poster: "gallery/na/video-4.jpg", project: "nakshatra", title: "Discover Vedant Nakshatra" },
  { id: "2HIF1WuCucw", poster: "gallery/na/video-7.jpg", project: "nakshatra", title: "A stone throw away from Badlapur Station" },
  { id: "_8QZtsWvt6E", poster: "gallery/na/video-6.jpg", project: "nakshatra", title: "Client testimonials - Vedant Nakshatra" },
  { id: "sEtCZB_9RmE", poster: "gallery/na/video-5.jpg", project: "nakshatra", title: "Client testimonials - Badlapur" },
];

const VIDEO_ITEMS: GalleryItem[] = VIDEOS.map((video) => ({
  type: "video" as const,
  src: `${SITE}${video.poster}`,
  alt: video.title,
  project: video.project,
  videoId: video.id,
}));

// Interleave videos through the images of their project so every filter shows them.
export const ALL_GALLERY_ITEMS: GalleryItem[] = (
  Object.keys(PROJECT_LABEL) as ProjectId[]
).flatMap((project) => {
  const images = GALLERY_ITEMS.filter((item) => item.project === project);
  const videos = VIDEO_ITEMS.filter((item) => item.project === project);
  const merged = [...images];
  videos.forEach((video, index) => {
    const at = Math.min(images.length, (index + 1) * 6);
    merged.splice(at, 0, video);
  });
  return merged;
});
