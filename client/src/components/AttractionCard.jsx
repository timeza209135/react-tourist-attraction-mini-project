import { shortenDescription } from "../utils/shortenDescription";

function AttractionCard({ attraction, onTagSelect }) {
  const mainPhotoUrl = attraction.photos[0];
  const previewPhotoUrls = attraction.photos.slice(1, 4);

  function handleCopyAttractionUrl() {
    navigator.clipboard.writeText(attraction.url);
  }

  return (
    <article className="flex flex-col gap-6 py-8 md:flex-row md:items-center">
      <img
        src={mainPhotoUrl}
        alt={attraction.title}
        className="h-56 w-full rounded-[28px] object-cover md:h-52 md:w-72 md:shrink-0"
      />

      <div className="min-w-0 flex-1">
        <a
          href={attraction.url}
          target="_blank"
          rel="noreferrer"
          className="text-lg font-bold text-gray-900"
        >
          {attraction.title}
        </a>
        <p className="mt-2 text-sm leading-6 text-gray-500">
          {shortenDescription(attraction.description)}
        </p>
        <a
          href={attraction.url}
          target="_blank"
          rel="noreferrer"
          className="mt-1 inline-block text-sm text-sky-500 underline underline-offset-2"
        >
          อ่านต่อ
        </a>
        <p className="mt-3 text-sm text-gray-700">
          <span>หมวด </span>
          {attraction.tags.map((tag, index) => {
            const isLastTag = index === attraction.tags.length - 1;
            const isBeforeLastTag = index === attraction.tags.length - 2;

            return (
              <span key={tag}>
                <button
                  type="button"
                  onClick={() => onTagSelect(tag)}
                  className="underline underline-offset-2"
                >
                  {tag}
                </button>
                {isBeforeLastTag ? " และ " : isLastTag ? "" : " "}
              </span>
            );
          })}
        </p>
        <div className="mt-4 flex gap-4">
          {previewPhotoUrls.map((photoUrl) => (
            <img
              key={photoUrl}
              src={photoUrl}
              alt=""
              className="h-20 w-24 rounded-xl object-cover"
            />
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={handleCopyAttractionUrl}
        aria-label="คัดลอกลิงก์สถานที่ท่องเที่ยว"
        title="คัดลอกลิงก์"
        className="shrink-0 rounded-full border border-sky-400 p-2 text-sky-500"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
          className="h-6 w-6"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244"
          />
        </svg>
      </button>
    </article>
  );
}

export default AttractionCard;
