/**
 * Portrait photos, loaded from Google Drive when the site builds.
 *
 * To change a photo: paste its Drive share link, make sure "Anyone with the link"
 * can view it, and measure `face`, `hair` and `center` again. They are all
 * percentages of the square photo. `face` is the box from FaceCount's YuNet detector.
 */
interface PhotoSource {
	drive: string;
	alt: string;
	label: string;
	face: { left: number; top: number; width: number; height: number };
	/** Top of the hair, from the top of the photo. The hero lines this up with the headline. */
	hair: number;
	/** Horizontal middle of the body. The slide centers on it. */
	center: number;
}

const sources: PhotoSource[] = [
	{
		drive: "https://drive.google.com/file/d/1bTzDa50-acyazBO5lRpGNK6dPzu7Nr24/view?usp=sharing",
		alt: "Reza Arya Wijaya grinning with arms crossed",
		label: "1 face found: me",
		face: { left: 46.52, top: 34.25, width: 15.47, height: 20.28 },
		hair: 29.5,
		center: 54.6,
	},
	{
		drive: "https://drive.google.com/file/d/11MalSKrlU1IdhHal5e55ovp34NMnFYtI/view?usp=sharing",
		alt: "Reza Arya Wijaya looking into the camera with a serious face",
		label: "Me, debugging",
		face: { left: 36.7, top: 33.33, width: 22.43, height: 31.31 },
		hair: 24.5,
		center: 50,
	},
];

/** Drive share links open a viewer page. This address returns the image itself. */
const imageUrl = (shareLink: string) => {
	const id = shareLink.match(/\/d\/([\w-]+)/)?.[1];
	if (!id) throw new Error(`Not a Google Drive share link: ${shareLink}`);
	return `https://lh3.googleusercontent.com/d/${id}=w2000`;
};

export const photos = sources.map(({ drive, ...photo }) => ({ ...photo, src: imageUrl(drive) }));

export type Photo = (typeof photos)[number];
