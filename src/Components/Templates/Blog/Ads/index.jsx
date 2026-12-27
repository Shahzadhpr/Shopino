import React from "react";

const AdsCard = () => {
  return (
    <article>
      <img
        src={`${import.meta.env.BASE_URL}assets/static/shopino-promo.svg`}
        alt="پیشنهادهای شگفت‌انگیز شاپینو"
        width={1200}
        height={630}
        loading="lazy"
        className="h-[148px] w-full rounded-2xl object-cover"
      />
    </article>
  );
};

export default AdsCard;
