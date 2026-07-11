// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Record Operations - Focused Note Pin
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { BarChart3, Bell, CalendarDays, CircleHelp, ClipboardList, EllipsisVertical, FilePenLine, FileText, FolderOpen, LayoutDashboard, List, ListFilter, ListTodo, Menu, Pencil, Plus, RefreshCwOff, Search, Settings } from "lucide-react";


export type RecordOperationsFocusedNotePinActionId = "create-new-1" | "menu-2" | "create-3" | "notifications-4" | "settings-5" | "status-6" | "date-7" | "list-view-8" | "board-view-9" | "create-record-10" | "retry-load-11" | "more-vert-12" | "edit-details-13" | "open-full-14" | "operations-1" | "editor-2" | "insights-3" | "settings-4" | "help-5";

export interface RecordOperationsFocusedNotePinProps {
  actions?: Partial<Record<RecordOperationsFocusedNotePinActionId, () => void>>;

}

export function RecordOperationsFocusedNotePin({ actions }: RecordOperationsFocusedNotePinProps) {
  return (
    <>
      {/* SideNavBar (Desktop) */}
      <nav className="hidden md:flex flex-col h-screen w-64 border-r border-outline-variant bg-surface-container-low p-gutter gap-component-gap-md fixed left-0 top-0 z-20">
      <div className="flex items-center gap-3 px-2 py-4 border-b border-outline-variant/30">
      <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary font-bold">F</div>
      <div>
      <h1 className="font-headline-md text-headline-md text-on-surface">Focused Note Pin</h1>
      <p className="font-body-sm text-body-sm text-on-surface-variant">Deep Work Workspace</p>
      </div>
      </div>
      <button className="flex items-center justify-center gap-2 w-full py-2 bg-primary text-on-primary rounded-lg font-medium hover:bg-primary/90 transition-colors mt-2" type="button" data-action-id="create-new-1" onClick={actions?.["create-new-1"]}>
      <Plus  style={{fontSize: "20px"}} aria-hidden={true} focusable="false" />
                  Create New
              </button>
      <div className="flex-1 overflow-y-auto py-2">
      <ul className="space-y-1">
      {/* Active Nav Item */}
      <li>
      <a className="flex items-center gap-3 px-3 py-2 rounded-lg bg-secondary-container text-on-secondary-container font-semibold transition-transform duration-150 transform hover:scale-95" href="#" data-action-id="operations-1" onClick={(event) => { event.preventDefault(); actions?.["operations-1"]?.(); }}>
      <ListTodo  data-weight="fill" style={{fontVariationSettings: "'FILL' 1"}} aria-hidden={true} focusable="false" />
                              Operations
                          </a>
      </li>
      {/* Inactive Nav Items */}
      <li>
      <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-colors" href="#" data-action-id="editor-2" onClick={(event) => { event.preventDefault(); actions?.["editor-2"]?.(); }}>
      <Pencil aria-hidden={true} focusable="false" />
                              Editor
                          </a>
      </li>
      <li>
      <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-colors" href="#" data-action-id="insights-3" onClick={(event) => { event.preventDefault(); actions?.["insights-3"]?.(); }}>
      <BarChart3 aria-hidden={true} focusable="false" />
                              Insights
                          </a>
      </li>
      </ul>
      </div>
      <div className="border-t border-outline-variant/30 pt-4 mt-auto">
      <ul className="space-y-1">
      <li>
      <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-colors font-body-sm text-body-sm" href="#" data-action-id="settings-4" onClick={(event) => { event.preventDefault(); actions?.["settings-4"]?.(); }}>
      <Settings  style={{fontSize: "18px"}} aria-hidden={true} focusable="false" />
                              Settings
                          </a>
      </li>
      <li>
      <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-colors font-body-sm text-body-sm" href="#" data-action-id="help-5" onClick={(event) => { event.preventDefault(); actions?.["help-5"]?.(); }}>
      <CircleHelp  style={{fontSize: "18px"}} aria-hidden={true} focusable="false" />
                              Help
                          </a>
      </li>
      </ul>
      </div>
      </nav>
      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col min-w-0 md:ml-64">
      {/* TopNavBar (Mobile & General Top Context) */}
      <header className="bg-surface border-b border-outline-variant sticky top-0 z-10 w-full">
      <div className="flex justify-between items-center w-full px-container-padding h-16 max-w-[1440px] mx-auto">
      {/* Mobile Menu Button & Title */}
      <div className="flex items-center gap-4 md:hidden">
      <button className="text-on-surface-variant p-1 rounded-md hover:bg-surface-container-high" type="button" aria-label="Menu" data-action-id="menu-2" onClick={actions?.["menu-2"]}>
      <Menu aria-hidden={true} focusable="false" />
      </button>
      <span className="font-display-lg-mobile text-display-lg-mobile text-on-surface font-bold">Focused Note Pin</span>
      </div>
      {/* Desktop Search (Left aligned per JSON config "search_bar": "on_left") */}
      <div className="hidden md:flex items-center flex-1 max-w-md mr-4 relative">
      <Search  style={{fontSize: "20px"}} className="absolute left-3 text-outline top-1/2 transform -translate-y-1/2" aria-hidden={true} focusable="false" />
      <input className="w-full pl-10 pr-4 py-1.5 bg-surface-container-low border border-outline-variant rounded-md font-body-md text-body-md focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors text-on-surface placeholder-on-surface-variant/70" placeholder="Search Operations..." type="text" />
      </div>
      {/* Right Actions */}
      <div className="flex items-center gap-2">
      <button className="hidden md:flex items-center justify-center px-4 py-1.5 bg-primary text-on-primary rounded-md font-medium text-body-md hover:bg-primary/90 transition-colors" type="button" data-action-id="create-3" onClick={actions?.["create-3"]}>
                              Create
                          </button>
      <div className="flex items-center border-l border-outline-variant/50 pl-2 ml-2 gap-1">
      <button className="p-1.5 text-on-surface-variant hover:bg-surface-container-high rounded-full transition-colors relative" type="button" aria-label="Notifications" data-action-id="notifications-4" onClick={actions?.["notifications-4"]}>
      <Bell  style={{fontSize: "22px"}} aria-hidden={true} focusable="false" />
      <span className="absolute top-1 right-1 w-2 h-2 bg-error rounded-full"></span>
      </button>
      <button className="p-1.5 text-on-surface-variant hover:bg-surface-container-high rounded-full transition-colors" type="button" aria-label="Settings" data-action-id="settings-5" onClick={actions?.["settings-5"]}>
      <Settings  style={{fontSize: "22px"}} aria-hidden={true} focusable="false" />
      </button>
      <img alt="User profile" className="w-8 h-8 rounded-full border border-outline-variant ml-2 object-cover cursor-pointer hover:opacity-80 transition-opacity" data-alt="A professional headshot of a user against a neutral grey background, high resolution, soft studio lighting, creating a calm and confident mood suitable for a minimalist tech interface." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCQBCKP9s65ByYvzcOFIwyLSSieawEEN7PHrRhu4_zTu5jmX88ctCbz168SZ_nKADp23lVa-13uBrnojgCA3PJ-jDh11cOyLqQ-ex6TE-_nI9ZA_75ExcHQaTuKtKUyEcx6GyCO9Cp-umlOtQXktQ9vx73qVDbeUocNZrwNizGXqxCmAh2QHjvaWXjOBpA-3Irbu38aOcetm90-Af6dLo7OKVdZH92gNbup9n4zRcW2G4dwg_X8vjbn6r1X2i7s_v3NYol64RuG-mDt" />
      </div>
      </div>
      </div>
      </header>
      {/* Main Canvas */}
      <main className="flex-1 p-gutter md:p-container-padding max-w-[1440px] mx-auto w-full flex flex-col gap-6 overflow-hidden">
      {/* Page Header & Metrics */}
      <div className="flex flex-col gap-4 mb-2">
      <div className="flex justify-between items-end">
      <div>
      <h2 className="font-headline-md text-headline-md text-on-surface">Record Operations</h2>
      <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">Manage and track your deep work notes and analytical records.</p>
      </div>
      <div className="text-right">
      <span className="font-data-mono text-data-mono text-on-surface-variant flex items-center justify-end gap-1">
      <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Last synced 2m ago
                              </span>
      </div>
      </div>
      {/* Bento Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex items-center justify-between shadow-sm">
      <div>
      <p className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">Total Records</p>
      <p className="font-display-lg text-display-lg text-on-surface mt-1">1,248</p>
      </div>
      <div className="w-10 h-10 rounded-full bg-primary-container/20 flex items-center justify-center text-primary">
      <FolderOpen aria-hidden={true} focusable="false" />
      </div>
      </div>
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex items-center justify-between shadow-sm">
      <div>
      <p className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">Active Notes</p>
      <p className="font-display-lg text-display-lg text-on-surface mt-1">42</p>
      </div>
      <div className="w-10 h-10 rounded-full bg-secondary-container/30 flex items-center justify-center text-on-secondary-container">
      <FilePenLine aria-hidden={true} focusable="false" />
      </div>
      </div>
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex items-center justify-between shadow-sm">
      <div>
      <p className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">Pending Actions</p>
      <p className="font-display-lg text-display-lg text-on-surface mt-1 text-tertiary-container">7</p>
      </div>
      <div className="w-10 h-10 rounded-full bg-tertiary-container/10 flex items-center justify-center text-tertiary-container">
      <ClipboardList aria-hidden={true} focusable="false" />
      </div>
      </div>
      </div>
      </div>
      {/* Toolbar (Filters & Actions) */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-surface-container-lowest p-3 border border-outline-variant rounded-lg">
      <div className="flex items-center gap-2 w-full sm:w-auto">
      {/* Mobile Search */}
      <div className="flex md:hidden items-center relative flex-1">
      <Search  style={{fontSize: "18px"}} className="absolute left-3 text-outline top-1/2 transform -translate-y-1/2" aria-hidden={true} focusable="false" />
      <input className="w-full pl-9 pr-3 py-1.5 bg-surface border border-outline-variant rounded-md font-body-sm text-body-sm focus:outline-none focus:border-primary" placeholder="Search..." type="text" />
      </div>
      <button className="flex items-center gap-1 px-3 py-1.5 border border-outline-variant rounded bg-surface hover:bg-surface-container-low transition-colors font-body-sm text-body-sm text-on-surface" type="button" data-action-id="status-6" onClick={actions?.["status-6"]}>
      <ListFilter  style={{fontSize: "16px"}} aria-hidden={true} focusable="false" />
                              Status
                          </button>
      <button className="flex items-center gap-1 px-3 py-1.5 border border-outline-variant rounded bg-surface hover:bg-surface-container-low transition-colors font-body-sm text-body-sm text-on-surface" type="button" data-action-id="date-7" onClick={actions?.["date-7"]}>
      <CalendarDays  style={{fontSize: "16px"}} aria-hidden={true} focusable="false" />
                              Date
                          </button>
      </div>
      <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
      <button className="p-1.5 border border-outline-variant rounded text-on-surface-variant hover:bg-surface-container-low transition-colors" title="List View" type="button" data-action-id="list-view-8" onClick={actions?.["list-view-8"]}>
      <List  style={{fontSize: "20px"}} aria-hidden={true} focusable="false" />
      </button>
      <button className="p-1.5 border border-outline-variant rounded text-on-surface-variant hover:bg-surface-container-low transition-colors bg-surface-container-high" title="Board View" type="button" data-action-id="board-view-9" onClick={actions?.["board-view-9"]}>
      <LayoutDashboard  style={{fontSize: "20px"}} aria-hidden={true} focusable="false" />
      </button>
      <button className="flex items-center gap-2 px-4 py-1.5 bg-primary text-on-primary rounded font-medium font-body-sm text-body-sm hover:bg-primary/90 transition-colors ml-2 shadow-sm" type="button" data-action-id="create-record-10" onClick={actions?.["create-record-10"]}>
      <Plus  style={{fontSize: "18px"}} aria-hidden={true} focusable="false" />
                              Create Record
                          </button>
      </div>
      </div>
      {/* Content Area: List + Preview Split */}
      <div className="flex-1 flex flex-col lg:flex-row gap-6 min-h-[500px] overflow-hidden">
      {/* Primary List Column */}
      <div className="flex-1 bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden flex flex-col shadow-sm">
      {/* Table Header */}
      <div className="grid grid-cols-12 gap-4 px-4 py-3 border-b border-outline-variant bg-surface-container-low font-label-caps text-label-caps text-on-surface-variant uppercase">
      <div className="col-span-6 lg:col-span-5">Title / Context</div>
      <div className="col-span-3 hidden md:block">Status</div>
      <div className="col-span-3 hidden lg:block">Last Modified</div>
      <div className="col-span-6 md:col-span-3 lg:col-span-1 text-right">Size</div>
      </div>
      {/* List Body (Scrollable) */}
      <div className="flex-1 overflow-y-auto">
      {/* Active Item */}
      <div className="grid grid-cols-12 gap-4 px-4 py-3 border-b border-outline-variant/50 bg-secondary-container/10 hover:bg-surface-container-low cursor-pointer items-center group">
      <div className="col-span-6 lg:col-span-5 flex items-center gap-3">
      <FileText  style={{fontSize: "20px"}} className="text-primary" aria-hidden={true} focusable="false" />
      <div>
      <p className="font-body-md text-body-md font-medium text-on-surface group-hover:text-primary transition-colors">Q3 Strategy Synthesis</p>
      <p className="font-body-sm text-body-sm text-on-surface-variant truncate">Consolidated notes from product offsite.</p>
      </div>
      </div>
      <div className="col-span-3 hidden md:flex items-center">
      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-surface border border-outline-variant text-on-surface font-data-mono text-data-mono">
      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Review
                                      </span>
      </div>
      <div className="col-span-3 hidden lg:block font-data-mono text-data-mono text-on-surface-variant">
                                      Oct 12, 14:30
                                  </div>
      <div className="col-span-6 md:col-span-3 lg:col-span-1 text-right font-data-mono text-data-mono text-on-surface-variant">
                                      24kb
                                  </div>
      </div>
      {/* Regular Items */}
      <div className="grid grid-cols-12 gap-4 px-4 py-3 border-b border-outline-variant/50 hover:bg-surface-container-low cursor-pointer items-center group">
      <div className="col-span-6 lg:col-span-5 flex items-center gap-3">
      <BarChart3  style={{fontSize: "20px"}} className="text-outline" aria-hidden={true} focusable="false" />
      <div>
      <p className="font-body-md text-body-md font-medium text-on-surface group-hover:text-primary transition-colors">User Interview Batch A</p>
      <p className="font-body-sm text-body-sm text-on-surface-variant truncate">Raw transcripts and initial tagging.</p>
      </div>
      </div>
      <div className="col-span-3 hidden md:flex items-center">
      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-surface border border-outline-variant text-on-surface font-data-mono text-data-mono">
      <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span> Draft
                                      </span>
      </div>
      <div className="col-span-3 hidden lg:block font-data-mono text-data-mono text-on-surface-variant">
                                      Oct 11, 09:15
                                  </div>
      <div className="col-span-6 md:col-span-3 lg:col-span-1 text-right font-data-mono text-data-mono text-on-surface-variant">
                                      1.2mb
                                  </div>
      </div>
      {/* Error State Mockup Row */}
      <div className="px-4 py-8 border-b border-outline-variant/50 bg-error-container/20 flex flex-col items-center justify-center text-center">
      <RefreshCwOff  style={{fontSize: "24px"}} className="text-error mb-2" aria-hidden={true} focusable="false" />
      <p className="font-body-sm text-body-sm text-on-error-container font-medium mb-2">Failed to load older records.</p>
      <button className="px-3 py-1 border border-error text-error rounded hover:bg-error-container transition-colors font-body-sm text-body-sm" type="button" data-action-id="retry-load-11" onClick={actions?.["retry-load-11"]}>
                                      Retry Load
                                  </button>
      </div>
      </div>
      </div>
      {/* Side Preview Panel */}
      <div className="w-full lg:w-96 bg-surface-container-lowest border border-outline-variant rounded-xl flex flex-col shadow-sm flex-shrink-0">
      {/* Preview Header */}
      <div className="px-5 py-4 border-b border-outline-variant flex justify-between items-start">
      <div>
      <div className="flex items-center gap-2 mb-1">
      <FileText  style={{fontSize: "18px"}} className="text-primary" aria-hidden={true} focusable="false" />
      <span className="font-data-mono text-data-mono text-on-surface-variant">REC-0892</span>
      </div>
      <h3 className="font-headline-md text-headline-md text-on-surface">Q3 Strategy Synthesis</h3>
      </div>
      <button className="text-on-surface-variant hover:text-on-surface" type="button" aria-label="More Vert" data-action-id="more-vert-12" onClick={actions?.["more-vert-12"]}>
      <EllipsisVertical  style={{fontSize: "20px"}} aria-hidden={true} focusable="false" />
      </button>
      </div>
      {/* Preview Content */}
      <div className="flex-1 p-5 overflow-y-auto font-body-md text-body-md text-on-surface-variant leading-relaxed">
      <div className="mb-6">
      <p className="font-label-caps text-label-caps text-outline mb-2">Metadata</p>
      <div className="grid grid-cols-2 gap-y-2 font-data-mono text-data-mono">
      <span className="text-outline">Created:</span>
      <span className="text-on-surface">Oct 10, 2023</span>
      <span className="text-outline">Author:</span>
      <span className="text-on-surface">S. Connor</span>
      <span className="text-outline">Tags:</span>
      <span className="text-on-surface flex gap-1">
      <span className="bg-surface-container border border-outline-variant px-1 rounded text-xs">strategy</span>
      <span className="bg-surface-container border border-outline-variant px-1 rounded text-xs">q3</span>
      </span>
      </div>
      </div>
      <div className="h-px w-full bg-outline-variant/30 my-4"></div>
      <div>
      <p className="font-label-caps text-label-caps text-outline mb-2">Abstract</p>
      <p className="mb-4">This document consolidates the findings from the executive offsite, focusing on structural realignments and the adoption of the new deterministic functional model for Q4 deployment.</p>
      <div className="bg-surface-container-low border border-outline-variant rounded p-3 font-data-mono text-data-mono text-xs">
                                      &gt; Primary objective: Decrease cognitive load across all tools by 15%.<br />
                                      &gt; Secondary objective: Standardize functional minimal aesthetic.
                                  </div>
      </div>
      </div>
      {/* Preview Actions */}
      <div className="p-4 border-t border-outline-variant bg-surface-container-low flex gap-2">
      <button className="flex-1 px-4 py-2 bg-surface border border-outline-variant text-on-surface rounded font-medium text-body-md hover:bg-surface-container-highest transition-colors" type="button" data-action-id="edit-details-13" onClick={actions?.["edit-details-13"]}>
                                  Edit Details
                              </button>
      <button className="flex-1 px-4 py-2 bg-primary text-on-primary rounded font-medium text-body-md hover:bg-primary/90 transition-colors" type="button" data-action-id="open-full-14" onClick={actions?.["open-full-14"]}>
                                  Open Full
                              </button>
      </div>
      </div>
      </div>
      </main>
      </div>
    </>
  );
}
