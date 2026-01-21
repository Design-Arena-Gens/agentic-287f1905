export default function Home() {
  return (
    <div className="relative flex min-h-screen justify-center px-4 py-16 sm:px-6 lg:px-12">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="animate-float absolute left-1/2 top-16 h-56 w-56 -translate-x-1/2 rounded-full bg-blue-100 blur-3xl opacity-70" />
        <div className="animate-float absolute left-[-4rem] top-2/3 hidden h-48 w-48 rounded-full bg-sky-100 blur-3xl opacity-60 sm:block" />
        <div className="animate-float absolute right-[-3rem] top-1/3 hidden h-64 w-64 rounded-full bg-cyan-100 blur-3xl opacity-50 md:block" />
      </div>
      <main className="glass relative w-full max-w-6xl rounded-3xl border border-white/50 p-6 shadow-2xl sm:p-10 lg:p-14">
        <section className="mb-14 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <div className="inline-flex items-center rounded-full bg-[var(--color-accent-soft)] px-4 py-1 text-sm font-semibold text-[var(--color-accent)]">
              Evidence-based daily playbook
            </div>
            <h1 className="mt-6 text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Elevate your body and brain with science-backed systems.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              Nutrition, growth, strength, energy, and longevity rely on a few
              high-impact habits repeated consistently. Use this quick-reference
              guide to build a resilient, powerful body and a clear, energized
              mind—without sorting through endless articles.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 text-sm font-medium text-slate-700">
              {[
                "Bone density",
                "Lean muscle",
                "Metabolic health",
                "Hormone balance",
                "Sustained focus",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-slate-200 bg-white px-4 py-1"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-inner">
            <h2 className="text-lg font-semibold text-slate-900">
              Weekly Vital Signs Snapshot
            </h2>
            <div className="grid gap-4 text-sm text-slate-600">
              {[
                {
                  title: "Energy",
                  detail:
                    "Keep average sleep ≥7.5h, daylight exposure within 60 minutes of waking, hydration ≥35 ml/kg.",
                },
                {
                  title: "Strength",
                  detail:
                    "2–3 total-body resistance sessions with progressive overload; track load or reps weekly.",
                },
                {
                  title: "Bone Health",
                  detail:
                    "Impact loading 3x/week (jumps, jogging, stair sprints) + calcium-rich meals daily.",
                },
                {
                  title: "Recovery",
                  detail:
                    "Resting HR within 5% of baseline, HRV trending upward or steady, no lingering joint pain.",
                },
              ].map((item) => (
                <div key={item.title} className="rounded-xl border border-slate-100 p-3">
                  <div className="font-semibold text-slate-800">{item.title}</div>
                  <p className="mt-1 text-slate-600">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mb-14">
          <h2 className="text-2xl font-semibold text-slate-900">
            The 4 non-negotiables
          </h2>
          <p className="mt-2 max-w-2xl text-slate-600">
            Anchor your week around these fundamentals. They create the foundation for
            enhanced bone growth, muscle strength, cognitive clarity, and longevity.
          </p>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {[
              {
                title: "Nutrition Rhythm",
                subtitle: "Build every plate around protein and color.",
                points: [
                  "1.6–2.2 g protein/kg bodyweight from whole foods; distribute across 3–4 meals.",
                  "Prioritize micronutrient density: leafy greens, cruciferous vegetables, berries, and omega-3 rich fats.",
                  "Stabilize energy with low-glycemic carbohydrates (sweet potato, lentils, oats) paired with protein or healthy fat.",
                ],
              },
              {
                title: "Strength & Power",
                subtitle: "Challenge muscle + bone with progressive load.",
                points: [
                  "Compound lifts (squat, hinge, push, pull, carry) 2–3x/week; track loading weekly.",
                  "Incorporate power: box jumps, med-ball throws, or Olympic-lift derivatives for fast-twitch activation.",
                  "Mobility bookends: dynamic warm-up pre-session, dedicated joint care (hips, shoulders, thoracic spine) post-session.",
                ],
              },
              {
                title: "Restorative Sleep",
                subtitle: "Nighttime routines dictate growth hormone release.",
                points: [
                  "Consistent 90-minute pre-bed wind-down: low light, stretching or breathing, no heavy meals.",
                  "Sleep cave: ≤19°C/66°F, blackout, silent or white noise; reserve bed for sleep & intimacy.",
                  "Daily morning light (10–15 min) anchors circadian rhythm; limit caffeine after midday.",
                ],
              },
              {
                title: "Recovery & Mindset",
                subtitle: "Stress is the silent limiter—train resilience.",
                points: [
                  "Zone 2 cardio 2x/week for mitochondrial density and metabolic flexibility.",
                  "Micro-recovery: 5-minute post-work breathwork or legs-up-the-wall to shift into parasympathetic state.",
                  "Weekly reflection: journal training, nutrition wins, gratitude to reinforce behavior change.",
                ],
              },
            ].map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <h3 className="text-xl font-semibold text-slate-900">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-slate-500">
                  {pillar.subtitle}
                </p>
                <ul className="mt-4 space-y-3 text-sm text-slate-600">
                  {pillar.points.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span className="mt-1 h-2 w-2 flex-none rounded-full bg-[var(--color-badge)]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-14 rounded-3xl border border-blue-100 bg-blue-50/60 p-8 shadow-inner">
          <h2 className="text-2xl font-semibold text-slate-900">
            Daily energy blueprint
          </h2>
          <p className="mt-2 max-w-2xl text-slate-600">
            Plug this template into your schedule. Keep at least one high-protein meal,
            one cruciferous vegetable serving, one fruit serving, and one mobility or
            movement micro-session each day.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {[
              {
                time: "Upon waking",
                focus:
                  "500 ml water + pinch of sea salt; daylight exposure; 5–10 slow diaphragmatic breaths.",
              },
              {
                time: "Breakfast anchor",
                focus:
                  "30–40 g protein (eggs & Greek yogurt) + complex carbs + berries for antioxidants.",
              },
              {
                time: "Mid-morning reset",
                focus:
                  "10-minute walk or mobility flow; stack with posture checks and neck/back decompression.",
              },
              {
                time: "Lunch power-up",
                focus:
                  "Lean protein + colorful vegetables + healthy fats; add fermented food for gut health.",
              },
              {
                time: "Afternoon stamina",
                focus:
                  "Hydrate every 90 minutes; optional green tea; 5-minute sunlight break to maintain circadian rhythm.",
              },
              {
                time: "Strength / high output",
                focus:
                  "Schedule when body temperature peaks (late afternoon). Pre-session: protein-rich snack + 3 g creatine.",
              },
              {
                time: "Evening meal",
                focus:
                  "Slow-digesting carbs (quinoa, root veg) to replenish glycogen; brassicas + omega-3s for anti-inflammation.",
              },
              {
                time: "Wind-down",
                focus:
                  "Cut screens 60 minutes before bed; magnesium glycinate (200–400 mg) if sleep quality needs support.",
              },
              {
                time: "Before lights-out",
                focus:
                  "Write tomorrow’s top 3 priorities; 4-7-8 breathing or non-sleep deep rest protocol.",
              },
            ].map((item) => (
              <div
                key={item.time}
                className="rounded-2xl border border-blue-100 bg-white/70 p-5 text-sm shadow-sm"
              >
                <div className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                  {item.time}
                </div>
                <p className="mt-2 text-slate-700">{item.focus}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-14 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-900">
              Nutrition & supplementation essentials
            </h2>
            <p className="mt-2 text-slate-600">
              Focus on whole foods first. Supplements fill gaps—use them strategically.
            </p>
            <div className="mt-6 space-y-5">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                  Daily plate targets
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-600">
                  <li>• Half plate vegetables & fruit (5+ colors/week).</li>
                  <li>• Palm-sized lean protein each meal; add legumes for extra fiber.</li>
                  <li>• Thumb-sized healthy fats (olive oil, nuts, avocado) for hormone production.</li>
                  <li>• Slow carbs: 1–2 fists of starchy veg or whole grains depending on training load.</li>
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                  Hydration cues
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-600">
                  <li>• 35–45 ml water/kg bodyweight; add 500 ml per intense training session.</li>
                  <li>• Include electrolytes when sweating heavily (sodium 500–1000 mg, potassium 200–400 mg).</li>
                  <li>• Limit sugary beverages; use herbal tea or infused water for variety.</li>
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                  Smart supplementation
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-600">
                  <li>
                    • Creatine monohydrate 3–5 g daily for strength, bone density, and cognitive support.
                  </li>
                  <li>
                    • Vitamin D3 + K2 (1000–2000 IU) if sun exposure is low; pair with fat-containing meal.
                  </li>
                  <li>
                    • Omega-3 (EPA/DHA ≥1000 mg) when fatty fish intake is under 2 servings/week.
                  </li>
                  <li>• Collagen or gelatin before impact training to support connective tissue.</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="grid gap-6">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">
                Bone growth & joint armor
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-600">
                <li>
                  • Pair heavy loading (squats, deadlifts, carries) with multidirectional impact: jump rope,
                  bounding, or pick-up sports.
                </li>
                <li>• Calcium: 1000–1200 mg via dairy, fortified plant milks, or leafy greens.</li>
                <li>
                  • Vitamin K, magnesium, and boron are critical cofactors—dark greens, seeds, prunes, and
                  legumes cover the bases.
                </li>
                <li>
                  • Prehab: include CARS (controlled articular rotations) for hips, shoulders, spine 3x/week.
                </li>
              </ul>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">
                Metabolic & hormonal balance
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-600">
                <li>• Keep waist-to-height ratio &lt;0.5; adjust caloric intake weekly based on trend.</li>
                <li>
                  • Strength training + walking after meals improves insulin sensitivity and growth hormone pulses.
                </li>
                <li>
                  • Maintain 20–30 g fiber/day; use resistant starch (cooled potatoes, green bananas) for gut health.
                </li>
                <li>
                  • Expose skin to early-morning light to reinforce cortisol awakening response and better sleep.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mb-14">
          <h2 className="text-2xl font-semibold text-slate-900">
            Weekly training matrix
          </h2>
          <p className="mt-2 text-slate-600">
            Cover all energy systems and joint patterns each week. Rotate modalities to stay adaptable.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {[
              {
                label: "Strength days (2–3x)",
                focus:
                  "Full-body sessions with 4–6 compound lifts (5–12 reps). Finish with loaded carries or core stability.",
              },
              {
                label: "Power / speed (1–2x)",
                focus:
                  "Sprints, plyometrics, or kettlebell swings. Keep total contacts &lt;60 jumps; focus on quality.",
              },
              {
                label: "Zone 2 conditioning (2x)",
                focus:
                  "45–60 min steady effort at conversational pace via cycling, running, rowing, or hiking.",
              },
              {
                label: "Mobility & soft tissue (daily micro)",
                focus:
                  "5–8 minutes of joint-specific work + foam rolling. Include ankle, hip flexor, thoracic spine.",
              },
              {
                label: "Skill / play (1x)",
                focus:
                  "Sports, dance, rock climbing—anything that challenges coordination and keeps training enjoyable.",
              },
              {
                label: "Regeneration (1x)",
                focus:
                  "Sauna 15–20 minutes, contrast showers, or nature immersion to downshift stress hormones.",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-slate-200 bg-white p-5 text-sm shadow-sm"
              >
                <div className="text-base font-semibold text-slate-900">
                  {item.label}
                </div>
                <p className="mt-2 text-slate-600">{item.focus}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-14 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-900">
              Habit momentum tracker
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Each column represents a pillar. Check off cells daily; aim for 80%+ adherence.
            </p>
            <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200">
              <table className="min-w-full divide-y divide-slate-200 text-sm">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold text-slate-600">
                      Habit
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-slate-600">
                      Daily cue
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-slate-600">
                      Tracking prompt
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white text-slate-600">
                  {[
                    {
                      habit: "Protein-rich breakfast",
                      cue: "Prep ingredients the night before",
                      track: "Log grams of protein; target ≥30 g",
                    },
                    {
                      habit: "Post-meal walk",
                      cue: "Leave shoes by the door after dinner",
                      track: "10-minute walk within 30 min of largest meal",
                    },
                    {
                      habit: "Mobility micro-dose",
                      cue: "Set hourly timer",
                      track: "3 rounds cat-cow, thoracic twist, squat sit",
                    },
                    {
                      habit: "Lights out ritual",
                      cue: "Phone on airplane mode at 60 min",
                      track: "Rate sleep quality 1–5 next morning",
                    },
                  ].map((row) => (
                    <tr key={row.habit}>
                      <td className="px-4 py-3 font-medium text-slate-700">
                        {row.habit}
                      </td>
                      <td className="px-4 py-3">{row.cue}</td>
                      <td className="px-4 py-3">{row.track}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-900">
              Rapid signal checks
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Review these biomarkers quarterly to fine-tune nutrition and training.
            </p>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li>
                • Blood work: fasting glucose (&lt;90 mg/dL), ApoB (&lt;80 mg/dL), hs-CRP (&lt;1.0 mg/L).
              </li>
              <li>
                • DEXA or InBody scan annually to monitor bone density and lean mass trends.
              </li>
              <li>• Grip strength benchmark: &gt;0.6 bodyweight (dominant hand).</li>
              <li>
                • Resting HR (60–65 bpm) and HRV baseline; investigate drops &gt;10% for more recovery.
              </li>
              <li>
                • Subjective: maintain high afternoon focus, minimal cravings, stable moods.
              </li>
            </ul>
            <div className="mt-6 rounded-2xl border border-slate-100 bg-slate-50/80 p-4 text-xs text-slate-500">
              Disclaimer: Always consult a medical professional before introducing new
              supplements, diagnosing conditions, or modifying medications. Use this guide
              as an educational starting point.
            </div>
          </div>
        </section>

        <footer className="rounded-3xl border border-slate-200 bg-white p-6 text-sm text-slate-600 shadow-sm">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Sustain the momentum
              </h2>
              <p>
                Review this blueprint weekly. Stack one new habit at a time, celebrate quick wins,
                and adjust based on your recovery signals.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <span className="rounded-full border border-slate-200 bg-white px-3 py-1">
                Consistency &gt; intensity
              </span>
              <span className="rounded-full border border-slate-200 bg-white px-3 py-1">
                Movement is medicine
              </span>
              <span className="rounded-full border border-slate-200 bg-white px-3 py-1">
                Fuel the mission
              </span>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
