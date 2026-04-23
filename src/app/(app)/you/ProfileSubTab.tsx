"use client";

import { useState } from "react";
import { Selector, BodyShapeCard, Chip, Button } from "@/components/ui";
import type { BodyShape } from "@/components/ui";
import { Sheet } from "@/components/app/Sheet";

type Profile = {
  gender: "Women" | "Men";
  bodyType: BodyShape;
  activities: string[];
  styleBiases: { name: string; score: number }[];
  colorType: string;
};

const ACTIVITY_OPTIONS = [
  "Work",
  "Errands",
  "Dating",
  "Gym",
  "Going out",
  "Classes",
  "Travel",
  "Brunch",
] as const;

const BODY_SHAPES: BodyShape[] = [
  "Hourglass",
  "Rectangle",
  "Pear/Triangle",
  "Apple/Round",
  "Inverted Triangle",
];

const INITIAL_PROFILE: Profile = {
  gender: "Women",
  bodyType: "Hourglass",
  activities: ["Work", "Errands", "Going out"],
  styleBiases: [
    { name: "Casual", score: 2 },
    { name: "Comfortable", score: 2 },
    { name: "Classic", score: 1 },
    { name: "Feminine", score: 1 },
    { name: "Minimalistic", score: -1 },
    { name: "Edgy", score: 0 },
  ],
  colorType: "Warm Autumn",
};

type Editing = null | "gender" | "body" | "activities" | "style" | "color";

export function ProfileSubTab() {
  const [profile, setProfile] = useState<Profile>(INITIAL_PROFILE);
  const [editing, setEditing] = useState<Editing>(null);

  // Top 3 style biases for preview
  const topStyles = [...profile.styleBiases]
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((s) => s.name)
    .join(", ");

  const rows: { id: Editing; label: string; value: string }[] = [
    { id: "gender",     label: "Gender",            value: profile.gender },
    { id: "body",       label: "Body type",         value: profile.bodyType },
    { id: "activities", label: "Weekly activities", value: profile.activities.join(", ") },
    { id: "style",      label: "Style preferences", value: topStyles },
    { id: "color",      label: "Color type",        value: profile.colorType },
  ];

  return (
    <div className="px-5">
      <div className="divide-y divide-black/[0.06]">
        {rows.map((row) => (
          <button
            key={row.label}
            type="button"
            onClick={() => setEditing(row.id)}
            className="w-full flex items-center gap-3 py-4 hover:bg-black/[0.02] -mx-2 px-2 rounded-md text-left"
          >
            <div className="flex-1 min-w-0">
              <p className="font-[family-name:var(--font-inter)] font-medium text-[14px] text-black">
                {row.label}
              </p>
              <p className="font-[family-name:var(--font-inter)] text-[13px] text-[#888] mt-0.5 truncate">
                {row.value}
              </p>
            </div>
            <ChevronRight />
          </button>
        ))}
      </div>

      {/* Edit modals */}
      <Sheet open={editing === "gender"} onClose={() => setEditing(null)} title="Gender">
        <div className="px-5 pt-2 pb-2 flex gap-3">
          {(["Women", "Men"] as const).map((g) => (
            <Selector
              key={g}
              label={g}
              selected={profile.gender === g}
              onClick={() => setProfile({ ...profile, gender: g })}
              className="flex-1"
            />
          ))}
        </div>
        <SaveBar onSave={() => setEditing(null)} />
      </Sheet>

      <Sheet open={editing === "body"} onClose={() => setEditing(null)} title="Body type">
        <div className="px-5 pt-2 pb-2 flex flex-wrap gap-3">
          {BODY_SHAPES.map((shape) => (
            <BodyShapeCard
              key={shape}
              shape={shape}
              selected={profile.bodyType === shape}
              onClick={() => setProfile({ ...profile, bodyType: shape })}
            />
          ))}
        </div>
        <SaveBar onSave={() => setEditing(null)} />
      </Sheet>

      <Sheet open={editing === "activities"} onClose={() => setEditing(null)} title="Weekly activities">
        <div className="px-5 pt-2 pb-2">
          <p className="font-[family-name:var(--font-inter)] text-[13px] text-[#888] mb-4">
            Pick all that apply.
          </p>
          <div className="flex flex-wrap gap-2">
            {ACTIVITY_OPTIONS.map((a) => {
              const selected = profile.activities.includes(a);
              return (
                <Chip
                  key={a}
                  label={a}
                  selected={selected}
                  onClick={() =>
                    setProfile({
                      ...profile,
                      activities: selected
                        ? profile.activities.filter((x) => x !== a)
                        : [...profile.activities, a],
                    })
                  }
                />
              );
            })}
          </div>
        </div>
        <SaveBar onSave={() => setEditing(null)} />
      </Sheet>

      <Sheet open={editing === "style"} onClose={() => setEditing(null)} title="Style preferences">
        <div className="px-5 pt-2 pb-2 space-y-4">
          <p className="font-[family-name:var(--font-inter)] text-[13px] text-[#888]">
            Score each style from –2 to +2.
          </p>
          {profile.styleBiases.map((bias) => (
            <StyleScoreRow
              key={bias.name}
              name={bias.name}
              score={bias.score}
              onChange={(score) =>
                setProfile({
                  ...profile,
                  styleBiases: profile.styleBiases.map((b) =>
                    b.name === bias.name ? { ...b, score } : b
                  ),
                })
              }
            />
          ))}
        </div>
        <SaveBar onSave={() => setEditing(null)} />
      </Sheet>

      <Sheet open={editing === "color"} onClose={() => setEditing(null)} title="Color type">
        <div className="px-5 pt-2 pb-4">
          <div className="bg-[#f5f3ed] rounded-2xl p-5 mb-4">
            <p className="font-[family-name:var(--font-inter)] text-[11px] text-[#888] uppercase mb-1" style={{ letterSpacing: "0.12em" }}>
              Current
            </p>
            <p className="font-[family-name:var(--font-inter)] font-semibold text-[22px] text-black">
              {profile.colorType}
            </p>
          </div>
          <Button
            variant="outlined"
            size="lg"
            fullWidth
            onClick={() => {
              // placeholder — real flow would launch camera
              alert("Selfie capture coming soon");
            }}
          >
            Retake selfie
          </Button>
        </div>
        <SaveBar onSave={() => setEditing(null)} />
      </Sheet>
    </div>
  );
}

// ── Sub-components ─────────────────────────────────────────────────────────────

function SaveBar({ onSave }: { onSave: () => void }) {
  return (
    <div className="sticky bottom-0 bg-white border-t border-black/[0.06] px-5 pt-3 pb-2">
      <Button variant="filled" size="lg" fullWidth onClick={onSave}>
        Save
      </Button>
    </div>
  );
}

function StyleScoreRow({
  name,
  score,
  onChange,
}: {
  name: string;
  score: number;
  onChange: (n: number) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="font-[family-name:var(--font-inter)] font-medium text-[14px] text-black">
        {name}
      </span>
      <div className="flex items-center gap-1.5">
        {[-2, -1, 0, 1, 2].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => onChange(n)}
            className={`size-9 rounded-full font-[family-name:var(--font-inter)] font-medium text-[12px] border ${
              score === n
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-white text-black border-black/15"
            }`}
          >
            {n > 0 ? `+${n}` : n}
          </button>
        ))}
      </div>
    </div>
  );
}

function ChevronRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-black/30">
      <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
