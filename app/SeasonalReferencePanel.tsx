import { getSeasonalEmoji, getSeasonalSuggestions } from "./seasonalSuggestions";

export default function SeasonalSuggestions({ eventId }: { eventId: string }) {
  const suggestions = getSeasonalSuggestions(eventId);
  if (suggestions.length === 0) return null;

  return (
    <section className="seasonal-suggestions" aria-labelledby={`seasonal-${eventId}`}>
      <div className="seasonal-suggestions-heading">
        <div>
          <span className="seasonal-suggestions-kicker">Concert detours</span>
          <h2 id={`seasonal-${eventId}`}>順遊靈感</h2>
        </div>
      </div>
      <p className="seasonal-suggestions-intro">
        依演出城市整理當季活動與常設景點。花期僅供參考；祭典與限定企畫依當年公告，已舉辦的活動不代表未來會重辦。
      </p>
      <div className="seasonal-suggestions-list">
        {suggestions.map((suggestion) => (
          <article className="seasonal-suggestion" key={suggestion.title}>
            <div className="seasonal-suggestion-top">
              <span className="seasonal-suggestion-category"><span className="seasonal-emoji" data-category={suggestion.category} aria-hidden="true">{getSeasonalEmoji(suggestion.category)}</span>{suggestion.category}</span>
              <span className="seasonal-suggestion-status">{suggestion.status}</span>
            </div>
            <h3>{suggestion.title}</h3>
            <p className="seasonal-suggestion-place">{suggestion.place}</p>
            <strong>{suggestion.referenceWindow}</strong>
            <p>{suggestion.note}</p>
            <a href={suggestion.sourceUrl} target="_blank" rel="noreferrer">
              {suggestion.sourceLabel} ↗
            </a>
          </article>
        ))}
      </div>
      <p className="seasonal-suggestions-updated">資料查核：2026/11/20。出發前請再查看連結中的最新公告。</p>
    </section>
  );
}
