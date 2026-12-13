import { useEffect, useState } from "react";
import { FALLBACK_IMAGE, getVerifiedCarImages } from "../data/carImages";
export default function useCarGallery(car) {
  const [images, setImages] = useState(
    car?.images?.length ? car.images : [FALLBACK_IMAGE],
  );
  useEffect(() => {
    const controller = new AbortController();
    setImages(car?.images?.length ? car.images : [FALLBACK_IMAGE]);
    getVerifiedCarImages(car, controller.signal)
      .then((found) => {
        if (found?.length && found[0] !== FALLBACK_IMAGE) {
          const gallery = [...new Set(found)].slice(0, 4);
          setImages(gallery);
        }
      })
      .catch(() => {});
    return () => controller.abort();
  }, [car]);
  return images;
}
