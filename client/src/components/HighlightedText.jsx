import { splitByKeyword } from "../insightSearch";

function HighlightedText({ text, term }) {
  return (
    <>
      {splitByKeyword(text, term).map((part, index) =>
        index % 2 === 1 ? <mark key={index}>{part}</mark> : part
      )}
    </>
  );
}

export default HighlightedText;
