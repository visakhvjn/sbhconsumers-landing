import Image from "next/image";
import guidePhoto from "@/public/guide.jpg";
import SkinGuideChat from "./SkinGuideChat";

const SHOW_CHATBOT = false;

const COVERS = [
  "Routines",
  "Ingredients",
  "Product picks",
  "Acne",
  "Oil control",
  "Dark spots",
  "Sunscreen",
  "Shaving irritation",
];

export default function GuideSection() {
  return (
    <section className="guide" id="guide" aria-labelledby="guide-title">
      <div className="wrap guide-grid">
        <div className="guide-copy">
          <span className="kicker">Skin guide</span>
          <h2 id="guide-title">
            Unsure <mark>what your skin needs?</mark>
          </h2>
          <p>
            Not sure what your skin type is, what to put on it, or which products to buy? This simple
            chatbot gives you straight answers. Ask it anything and find out what your skin needs.
          </p>
          <ul className="covers" aria-label="What the guide covers">
            {COVERS.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
        {SHOW_CHATBOT ? (
          <SkinGuideChat />
        ) : (
          <figure className="guide-photo">
            <Image
              src={guidePhoto}
              alt="Minimalist amber glass cleanser and serum bottles beside a matte cream tube and folded waffle towel on a warm stone bathroom counter"
              sizes="(min-width: 62rem) 44vw, 100vw"
              placeholder="blur"
            />
          </figure>
        )}
      </div>
    </section>
  );
}
