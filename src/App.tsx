import { useState, useEffect, useRef, useMemo } from "react";
import { listen } from "@tauri-apps/api/event";
import { invoke } from "@tauri-apps/api/core";
import { readText } from "@tauri-apps/plugin-clipboard-manager";
import { Search, Copy, Trash2, GripVertical } from "lucide-react";
import "./App.css";

interface Snippet {
  id: string;
  text: string;
  timestamp: number;
}

const STORAGE_KEY = "snippetvault_history";
const MAX_SNIPPETS = 50;

function App() {
  const [snippets, setSnippets] = useState<Snippet[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const lastClipboardText = useRef<string>("");
  const snippetsRef = useRef<Snippet[]>([]);

  // Filter snippets based on search query
  const filteredSnippets = useMemo(() => {
    if (!searchQuery.trim()) {
      return snippets;
    }
    const query = searchQuery.toLowerCase();
    return snippets.filter((snippet) =>
      snippet.text.toLowerCase().includes(query)
    );
  }, [snippets, searchQuery]);

  // Load persisted snippets on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as Snippet[];
        setSnippets(parsed);
        // Set the last clipboard text to the most recent snippet to avoid immediate duplicate
        if (parsed.length > 0) {
          lastClipboardText.current = parsed[0].text;
        }
      } catch (e) {
        console.error("Failed to load snippets from storage:", e);
      }
    }
  }, []);

  // Keep snippetsRef in sync with snippets state
  useEffect(() => {
    snippetsRef.current = snippets;
  }, [snippets]);

  // Persist snippets to local storage whenever they change
  useEffect(() => {
    if (snippets.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(snippets));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [snippets]);

  // Listen for clear-history event from Rust backend
  useEffect(() => {
    let unlistenFn: (() => void) | null = null;

    const setupClearHistoryListener = async () => {
      const unlisten = await listen("clear-history", () => {
        setSnippets([]);
        lastClipboardText.current = "";
        localStorage.removeItem(STORAGE_KEY);
      });
      unlistenFn = unlisten;
    };

    setupClearHistoryListener();

    return () => {
      if (unlistenFn) {
        unlistenFn();
      }
    };
  }, []);

  // Poll clipboard every 1 second
  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const currentText = await readText();

        // Only process if we have text and it's different from the last one
        if (currentText && currentText !== lastClipboardText.current) {
          // Check if this snippet already exists (prevent duplicates)
          const isDuplicate = snippetsRef.current.some(
            (snippet) => snippet.text === currentText
          );

          if (!isDuplicate) {
            // Create new snippet
            const newSnippet: Snippet = {
              id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
              text: currentText,
              timestamp: Date.now(),
            };

            // Add to the beginning of the list and keep only the most recent 50
            setSnippets((prev) => {
              const updated = [newSnippet, ...prev];
              return updated.slice(0, MAX_SNIPPETS);
            });

            // Update the last clipboard text
            lastClipboardText.current = currentText;
          } else {
            // Even if it's a duplicate, update the ref to avoid re-checking
            lastClipboardText.current = currentText;
          }
        } else if (!currentText) {
          // Clear the ref if clipboard is empty
          lastClipboardText.current = "";
        }
      } catch (error) {
        console.error("Error reading clipboard:", error);
      }
    }, 1000); // Poll every 1 second

    return () => {
      clearInterval(interval);
    };
  }, []); // Empty dependency array - interval runs independently

  // Copy snippet to clipboard
  const handleCopy = async (snippet: Snippet) => {
    try {
      await invoke("write_to_clipboard", { text: snippet.text });
      setCopiedId(snippet.id);
      setTimeout(() => setCopiedId(null), 2000); // Reset after 2 seconds
    } catch (error) {
      console.error("Failed to copy to clipboard:", error);
    }
  };

  // Delete snippet
  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent triggering copy
    setSnippets((prev) => prev.filter((snippet) => snippet.id !== id));
  };

  // Get preview text (max 3 lines)
  const getPreview = (text: string): string => {
    const lines = text.split("\n");
    if (lines.length <= 3) {
      return text;
    }
    return lines.slice(0, 3).join("\n") + "...";
  };

  return (
    <div className="h-screen bg-[#1e1e1e] text-white flex flex-col overflow-hidden">
      {/* Header with Search */}
      <div className="pt-6 px-4 pb-4 border-b border-gray-800">
        {/* Draggable Title Bar with Drag Handle */}
        <div className="flex items-center gap-3 mb-4">
          {/* Dedicated Drag Handle Button */}
          <button
            data-tauri-drag-region
            className="flex items-center justify-center w-8 h-8 cursor-move hover:bg-gray-700 active:bg-gray-600 rounded transition-colors border border-gray-600 hover:border-gray-500"
            title="Drag to move window"
            onMouseDown={(e) => e.preventDefault()}
          >
            <GripVertical className="w-5 h-5 text-gray-400 pointer-events-none" />
          </button>
          
          <div className="flex-1">
            <h1 className="text-xl font-semibold text-blue-500 select-none">SnippetVault</h1>
            <span className="text-xs text-gray-500 select-none">
              {snippets.length} snippet{snippets.length !== 1 ? "s" : ""}
            </span>
          </div>
        </div>
        
        {/* Search Bar - Not draggable */}
        <div className="relative" style={{ pointerEvents: 'auto' }}>
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
          <input
            type="text"
            placeholder="Search snippets..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onMouseDown={(e) => e.stopPropagation()}
            onFocus={(e) => e.stopPropagation()}
            className="w-full pl-10 pr-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
            autoFocus
          />
        </div>
      </div>

      {/* Snippets List */}
      <div className="flex-1 overflow-y-auto">
        {filteredSnippets.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full py-12 px-4">
            <p className="text-gray-500 text-center">
              {searchQuery
                ? "No snippets match your search"
                : "No snippets yet. Copy something to get started!"}
            </p>
          </div>
        ) : (
          <div className="p-2 space-y-1">
            {filteredSnippets.map((snippet) => (
              <div
                key={snippet.id}
                onClick={() => handleCopy(snippet)}
                className="group relative bg-gray-800 hover:bg-gray-700 border border-gray-700 hover:border-blue-500 rounded-lg p-3 cursor-pointer transition-all duration-150 hover:shadow-lg hover:shadow-blue-500/10"
              >
                {/* Snippet Preview (max 3 lines) */}
                <pre className="text-sm whitespace-pre-wrap break-words text-gray-300 font-sans line-clamp-3 overflow-hidden">
                  {getPreview(snippet.text)}
                </pre>

                {/* Timestamp */}
                <p className="text-xs text-gray-500 mt-2">
                  {new Date(snippet.timestamp).toLocaleString()}
                </p>

                {/* Action Buttons */}
                <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  {/* Copy Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCopy(snippet);
                    }}
                    className={`p-1.5 rounded hover:bg-gray-700 transition-colors ${
                      copiedId === snippet.id
                        ? "text-green-400"
                        : "text-gray-400 hover:text-blue-400"
                    }`}
                    title="Copy"
                  >
                    <Copy className="w-4 h-4" />
                  </button>

                  {/* Delete Button */}
                  <button
                    onClick={(e) => handleDelete(snippet.id, e)}
                    className="p-1.5 rounded hover:bg-gray-700 text-gray-400 hover:text-red-400 transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Copy Feedback */}
                {copiedId === snippet.id && (
                  <div className="absolute inset-0 flex items-center justify-center bg-green-500/20 rounded-lg pointer-events-none">
                    <span className="text-green-400 text-sm font-medium">
                      Copied!
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
