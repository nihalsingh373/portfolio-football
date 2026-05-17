export default function PhoneCard({ video }) {
  return (
    <div className="phone-wrap">

      <div className="phone-frame">

        <div className="phone-notch" />

        <div className="phone-screen">

          <iframe
            src={
              video.insta
                ? video.insta
                : video.vimeo
                ? video.vimeo
                : `https://www.youtube.com/embed/${video.ytid}`
            }

            title={video.title}

            allow="autoplay; fullscreen; picture-in-picture"

            allowFullScreen

            loading="lazy"

            frameBorder="0"

            scrolling="no"
          ></iframe>

        </div>

        <div className="phone-bottom" />

      </div>

      <div className="phone-info">

        <div className="p-cat">
          Short Form · 9:16
        </div>

        <div className="p-title">
          {video.title}
        </div>

        <div className="p-tags">
          {video.tags.map((t) => (
            <span key={t} className="p-tag">
              {t}
            </span>
          ))}
        </div>

      </div>

    </div>
  );
}