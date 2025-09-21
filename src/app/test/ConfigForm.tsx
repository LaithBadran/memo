"use client";
import { useState } from "react";
import type { TestConfig, StimulusType } from "../../types/testConfig";

const defaultConfig: TestConfig = {
  stimulusType: "numbers",
  sequenceLength: 6,
  repetitions: 1,
  displayTime: 1000,
  feedbackTime: 500,
  instantFeedback: false,
  randomization: true,
  numberRange: { min: "100000", max: "999999" },
  numberFormatPattern: "XXX XXX XXX",
  shortcuts: {
    submit: "enter",
    start: "space",
    pause: "space",
    back: "escape",
    next: "n",
    repeat: "r",
  },
};

const stimulusTypes: StimulusType[] = ["numbers", "words", "mixed", "visual", "audio"];

export default function ConfigForm({ onStart }:{ onStart: (config: TestConfig) => void }) {
  const [config, setConfig] = useState<TestConfig>(defaultConfig);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value, type } = e.target;
    let checked = false;
    if (type === "checkbox" && "checked" in e.target) {
      checked = (e.target as HTMLInputElement).checked;
    }
    setConfig((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onStart(config);
  }

  return (
    <form className="w-full max-w-lg mx-auto bg-white p-6 rounded shadow" onSubmit={handleSubmit}>
      <h2 className="text-2xl font-bold mb-4">Configure Memory Test</h2>
      <div className="mb-3">
        <label className="block mb-1 font-medium">Stimulus Type</label>
        <select name="stimulusType" value={config.stimulusType} onChange={handleChange} className="w-full border rounded p-2">
          {stimulusTypes.map((type) => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </div>
      <div className="mb-3 flex gap-4">
        <div className="flex-1">
          <label className="block mb-1 font-medium">Sequence Length</label>
          <input type="number" name="sequenceLength" value={config.sequenceLength} onChange={handleChange} className="w-full border rounded p-2" min={1} />
        </div>
        <div className="flex-1">
          <label className="block mb-1 font-medium">Repetitions</label>
          <input type="number" name="repetitions" value={config.repetitions} onChange={handleChange} className="w-full border rounded p-2" min={1} />
        </div>
      </div>
      <div className="mb-3 flex gap-4">
        <div className="flex-1">
          <label className="block mb-1 font-medium">Display Time (ms)</label>
          <input type="number" name="displayTime" value={config.displayTime} onChange={handleChange} className="w-full border rounded p-2" min={1} />
        </div>
        <div className="flex-1">
          <label className="block mb-1 font-medium">Feedback Time (ms)</label>
          <input type="number" name="feedbackTime" value={config.feedbackTime} onChange={handleChange} className="w-full border rounded p-2" min={0} />
        </div>
      </div>
      <div className="mb-3 flex gap-4">
        <div className="flex-1">
          <label className="block mb-1 font-medium">Number Min</label>
          <input type="text" name="numberRange.min" value={config.numberRange?.min || ""} onChange={e => setConfig(prev => ({...prev, numberRange: { ...prev.numberRange, min: e.target.value }}))} className="w-full border rounded p-2" />
        </div>
        <div className="flex-1">
          <label className="block mb-1 font-medium">Number Max</label>
          <input type="text" name="numberRange.max" value={config.numberRange?.max || ""} onChange={e => setConfig(prev => ({...prev, numberRange: { ...prev.numberRange, max: e.target.value }}))} className="w-full border rounded p-2" />
        </div>
      </div>
      <div className="mb-3">
        <label className="block mb-1 font-medium">Number Format Pattern</label>
        <input type="text" name="numberFormatPattern" value={config.numberFormatPattern || ""} onChange={handleChange} className="w-full border rounded p-2" placeholder="XXX XXX XXX or XXX,XXX,XXX" />
      </div>
      <div className="mb-3 flex items-center gap-4">
        <label className="flex items-center gap-2">
          <input type="checkbox" name="instantFeedback" checked={config.instantFeedback} onChange={handleChange} />
          Instant Mode
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" name="randomization" checked={config.randomization} onChange={handleChange} />
          Randomization
        </label>
      </div>
      <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded font-semibold hover:bg-blue-700 transition">Start Test</button>
    </form>
  );
}
