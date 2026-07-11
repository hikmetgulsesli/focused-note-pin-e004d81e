// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Record Editor - Focused Note Pin
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { BadgeHelp, BarChart3, Bell, ChevronDown, CircleAlert, CircleHelp, FilePenLine, ListTodo, Pencil, Plus, Save, Settings, X } from "lucide-react";


export type RecordEditorFocusedNotePinActionId = "create-new-1" | "notifications-2" | "settings-3" | "create-4" | "cancel-5" | "save-record-6" | "close-7" | "close-8" | "operations-1" | "editor-2" | "insights-3" | "settings-4" | "help-5" | "operations-6" | "editor-7" | "insights-8";

export interface RecordEditorFocusedNotePinProps {
  actions?: Partial<Record<RecordEditorFocusedNotePinActionId, () => void>>;

}

export function RecordEditorFocusedNotePin({ actions }: RecordEditorFocusedNotePinProps) {
  return (
    <>
      <aside className="bg-surface-container-low border-r border-outline-variant flex flex-col h-full p-gutter gap-component-gap-md docked left-0 h-full w-64 hidden md:flex shrink-0">
      <div className="flex items-center gap-component-gap-sm mb-container-padding">
      <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary">
      <FilePenLine aria-hidden={true} focusable="false" />
      </div>
      <div>
      <div className="font-headline-md text-headline-md font-bold text-on-surface">Focused Note Pin</div>
      <div className="font-body-sm text-body-sm text-on-surface-variant">Deep Work Workspace</div>
      </div>
      </div>
      <button className="w-full bg-primary text-on-primary rounded-lg py-2 px-4 font-body-sm text-body-sm font-medium flex items-center justify-center gap-2 hover:bg-primary-container hover:text-on-primary-container transition-colors" type="button" data-action-id="create-new-1" onClick={actions?.["create-new-1"]}>
      <Plus className="text-sm" aria-hidden={true} focusable="false" />
              Create New
          </button>
      <nav className="flex-1 mt-6 flex flex-col gap-1">
      <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-colors text-on-surface-variant pb-1 font-body-sm text-body-sm" href="#" data-action-id="operations-1" onClick={(event) => { event.preventDefault(); actions?.["operations-1"]?.(); }}>
      <ListTodo className="text-lg" aria-hidden={true} focusable="false" />
                  Operations
              </a>
      <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-colors bg-secondary-container text-on-secondary-container font-semibold rounded-lg font-body-sm text-body-sm" href="#" data-action-id="editor-2" onClick={(event) => { event.preventDefault(); actions?.["editor-2"]?.(); }}>
      <Pencil style={{fontVariationSettings: "'FILL' 1"}} className="text-lg" aria-hidden={true} focusable="false" />
                  Editor
              </a>
      <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-colors text-on-surface-variant pb-1 font-body-sm text-body-sm" href="#" data-action-id="insights-3" onClick={(event) => { event.preventDefault(); actions?.["insights-3"]?.(); }}>
      <BarChart3 className="text-lg" aria-hidden={true} focusable="false" />
                  Insights
              </a>
      </nav>
      <div className="mt-auto flex flex-col gap-1 pt-4 border-t border-outline-variant">
      <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-colors font-body-sm text-body-sm" href="#" data-action-id="settings-4" onClick={(event) => { event.preventDefault(); actions?.["settings-4"]?.(); }}>
      <Settings className="text-lg" aria-hidden={true} focusable="false" />
                  Settings
              </a>
      <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-colors font-body-sm text-body-sm" href="#" data-action-id="help-5" onClick={(event) => { event.preventDefault(); actions?.["help-5"]?.(); }}>
      <CircleHelp className="text-lg" aria-hidden={true} focusable="false" />
                  Help
              </a>
      </div>
      </aside>
      <main className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
      <header className="bg-surface border-b border-outline-variant flex justify-between items-center w-full px-container-padding h-16 max-w-[1440px] mx-auto shrink-0 md:hidden">
      <div className="flex items-center gap-4 w-full">
      <div className="font-display-lg-mobile text-display-lg-mobile font-bold text-on-surface">Focused Note Pin</div>
      <nav className="hidden sm:flex gap-6 ml-8 h-full items-end">
      <a className="text-on-surface-variant pb-1 hover:text-primary transition-colors font-body-md text-body-md" href="#" data-action-id="operations-6" onClick={(event) => { event.preventDefault(); actions?.["operations-6"]?.(); }}>Operations</a>
      <a className="text-primary font-bold border-b-2 border-primary pb-1 hover:text-primary transition-colors font-body-md text-body-md" href="#" data-action-id="editor-7" onClick={(event) => { event.preventDefault(); actions?.["editor-7"]?.(); }}>Editor</a>
      <a className="text-on-surface-variant pb-1 hover:text-primary transition-colors font-body-md text-body-md" href="#" data-action-id="insights-8" onClick={(event) => { event.preventDefault(); actions?.["insights-8"]?.(); }}>Insights</a>
      </nav>
      <div className="ml-auto flex items-center gap-4">
      <button className="text-on-surface-variant hover:text-primary transition-colors" type="button" aria-label="Notifications" data-action-id="notifications-2" onClick={actions?.["notifications-2"]}>
      <Bell aria-hidden={true} focusable="false" />
      </button>
      <button className="text-on-surface-variant hover:text-primary transition-colors" type="button" aria-label="Settings" data-action-id="settings-3" onClick={actions?.["settings-3"]}>
      <Settings aria-hidden={true} focusable="false" />
      </button>
      <button className="bg-primary text-on-primary rounded px-4 py-1.5 font-body-sm text-body-sm font-medium hover:opacity-80 transition-opacity" type="button" data-action-id="create-4" onClick={actions?.["create-4"]}>Create</button>
      <img alt="User profile" className="w-8 h-8 rounded-full border border-outline-variant object-cover" data-alt="A clean, minimalist user profile avatar placeholder, light gray background with a subtle darker gray silhouette icon." src="https://lh3.googleusercontent.com/aida-public/AB6AXuC7e9pOQ7PxBq2wqg1mgoyXqVZZroJwLDKzS0Xilr1G3qHvTcIGJ20pB6_oFiOWBPA-vjYZ2f8ftQK3AaTv-FdqdW2JVT_c4a6YxSUcIV9VppuE5wONH_-m61OW4xdqkSzNwXVMiwwVJhodJFJsxpTfZrXNDm6FKOKTW-vne34yCndL7k3TCsqEw5uge8O-OH2ens4auhgxgVggRtBvf2eK7wOCsf4AdXrxl-uX3CnnNUSymr6pnpH_zDPugvGRL1Wzc1NPgbsjvDDR" />
      </div>
      </div>
      </header>
      <div className="flex-1 overflow-y-auto bg-surface-container p-4 md:p-container-padding">
      <div className="max-w-6xl mx-auto flex flex-col gap-container-padding h-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-outline-variant shrink-0">
      <div>
      <h1 className="font-display-lg text-display-lg text-on-surface mb-1">Record Editor</h1>
      <p className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-2">
      <span className="w-2 h-2 rounded-full bg-secondary"></span>
                              Unsaved Changes
                          </p>
      </div>
      <div className="flex items-center gap-3">
      <button className="px-4 py-2 border border-outline-variant text-on-surface font-body-sm text-body-sm rounded hover:bg-surface-container-high transition-colors focus:ring-2 focus:ring-primary" type="button" data-action-id="cancel-5" onClick={actions?.["cancel-5"]}>Cancel</button>
      <button className="px-4 py-2 bg-primary text-on-primary font-body-sm text-body-sm rounded hover:bg-primary-container transition-colors focus:ring-2 focus:ring-offset-1 focus:ring-primary flex items-center gap-2" type="button" data-action-id="save-record-6" onClick={actions?.["save-record-6"]}>
      <Save className="text-sm" aria-hidden={true} focusable="false" />
                              Save Record
                          </button>
      </div>
      </div>
      <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-0">
      <div className="flex-1 flex flex-col gap-6 bg-surface-container-lowest rounded-xl border border-outline-variant p-6 h-full shadow-sm">
      <div className="flex flex-col gap-2 shrink-0">
      <label className="font-label-caps text-label-caps text-on-surface-variant flex items-center gap-1" htmlFor="record-title">
                                  Title <span className="text-error">*</span>
      </label>
      <input className="w-full bg-surface border border-error rounded-lg px-4 py-3 font-headline-md text-headline-md text-on-surface placeholder:text-outline-variant focus:border-primary focus:ring-1 focus:ring-primary transition-colors" id="record-title" placeholder="Enter a descriptive title..." type="text" defaultValue="" />
      <p className="font-body-sm text-body-sm text-error flex items-center gap-1 mt-1">
      <CircleAlert className="text-sm" aria-hidden={true} focusable="false" />
                                  Title is required to save this record.
                              </p>
      </div>
      <div className="flex flex-col gap-2 flex-1 min-h-[300px]">
      <label className="font-label-caps text-label-caps text-on-surface-variant flex items-center gap-1" htmlFor="record-content">
                                  Content Body <span className="text-error">*</span>
      </label>
      <textarea className="w-full flex-1 bg-surface border border-outline-variant rounded-lg px-4 py-3 font-body-md text-body-md text-on-surface placeholder:text-outline-variant focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none" id="record-content" placeholder="Start typing your notes here..."></textarea>
      </div>
      </div>
      <div className="w-full lg:w-80 flex flex-col gap-6 shrink-0">
      <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-5 flex flex-col gap-5 shadow-sm">
      <h3 className="font-label-caps text-label-caps text-on-surface uppercase tracking-wider mb-2">Properties</h3>
      <div className="flex flex-col gap-2">
      <label className="font-body-sm text-body-sm text-on-surface-variant" htmlFor="record-priority">Priority Level</label>
      <div className="relative">
      <select className="w-full appearance-none bg-surface border border-outline-variant rounded lg px-3 py-2 font-body-md text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary pr-8" id="record-priority">
      <option value="low">Low Priority</option>
      <option selected={true} value="medium">Medium Priority</option>
      <option value="high">High Priority</option>
      <option value="critical">Critical</option>
      </select>
      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-outline-variant pointer-events-none" aria-hidden={true} focusable="false" />
      </div>
      </div>
      <hr className="border-outline-variant border-t" />
      <div className="flex flex-col gap-3">
      <label className="font-body-sm text-body-sm text-on-surface-variant">Publication Status</label>
      <label className="flex items-center gap-3 cursor-pointer group">
      <div className="relative">
      <input defaultChecked={true} className="sr-only peer" type="checkbox" />
      <div className="w-10 h-5 bg-surface-container-high peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary border border-outline-variant peer-checked:border-primary"></div>
      </div>
      <span className="font-body-md text-body-md text-on-surface select-none">Active</span>
      </label>
      </div>
      <hr className="border-outline-variant border-t" />
      <div className="flex flex-col gap-2">
      <label className="font-body-sm text-body-sm text-on-surface-variant">Tags</label>
      <div className="flex flex-wrap gap-2 mb-2">
      <span className="inline-flex items-center gap-1 bg-surface-container px-2 py-1 rounded border border-outline-variant font-data-mono text-data-mono text-on-surface-variant">
      <span className="w-1.5 h-1.5 rounded-full bg-tertiary-container"></span>
                                          Research
                                          <button className="hover:text-error ml-1" type="button" aria-label="Close" data-action-id="close-7" onClick={actions?.["close-7"]}><X className="text-[14px]" aria-hidden={true} focusable="false" /></button>
      </span>
      <span className="inline-flex items-center gap-1 bg-surface-container px-2 py-1 rounded border border-outline-variant font-data-mono text-data-mono text-on-surface-variant">
      <span className="w-1.5 h-1.5 rounded-full bg-primary-container"></span>
                                          Draft
                                          <button className="hover:text-error ml-1" type="button" aria-label="Close" data-action-id="close-8" onClick={actions?.["close-8"]}><X className="text-[14px]" aria-hidden={true} focusable="false" /></button>
      </span>
      </div>
      <div className="relative">
      <input className="w-full bg-surface border border-outline-variant rounded lg px-3 py-2 font-body-sm text-body-sm text-on-surface placeholder:text-outline-variant focus:border-primary focus:ring-1 focus:ring-primary pl-8" placeholder="Add a tag..." type="text" />
      <BadgeHelp className="absolute left-2.5 top-1/2 -translate-y-1/2 text-outline-variant text-[18px]" aria-hidden={true} focusable="false" />
      </div>
      </div>
      </div>
      </div>
      </div>
      </div>
      </div>
      </main>
    </>
  );
}
