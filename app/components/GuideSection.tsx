import { STARTERS } from "@/lib/chat-schema";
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
          <div className="guide-card" role="region" aria-label="SBH skin guide preview">
            <div className="chat-head">
              <span className="avatar" aria-hidden="true">
                S
              </span>
              <div>
                <b>SBH skin guide</b>
                <span>Ingredient-first skincare basics</span>
              </div>
              <span className="soon-badge">Soon</span>
            </div>
            <div className="guide-card-body">
              <h3>What the guide will help with</h3>
              <p className="guide-card-lead">
                We&rsquo;re putting the finishing touches on the interactive skin guide. Here&rsquo;s
                what you&rsquo;ll be able to get straight answers on:
              </p>
              <ul className="guide-card-list">
                {STARTERS.map((item) => (
                  <li key={item}>
                    <span className="tick" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="routine guide-card-routine" aria-label="Simple daily basics">
                <div className="am">
                  <h4>AM</h4>
                  <ol>
                    <li>Gentle cleanser</li>
                    <li>Lightweight moisturiser</li>
                    <li>Broad-spectrum SPF</li>
                  </ol>
                </div>
                <div className="pm">
                  <h4>PM</h4>
                  <ol>
                    <li>Cleanse off the day</li>
                    <li>Targeted active</li>
                    <li>Barrier moisturiser</li>
                  </ol>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
