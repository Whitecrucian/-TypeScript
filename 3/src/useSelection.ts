import { useCallback, useState } from "react";

export type SelectionId = string | null;

export interface UseSelectionResult {
  selectedId: SelectionId;
  select: (id: string) => void;
  reset: () => void;
}

export function useSelection(initialId: SelectionId = null): UseSelectionResult {
  const [selectedId, setSelectedId] = useState<SelectionId>(initialId);

  const select = useCallback((id: string): void => {
    setSelectedId(id);
  }, []);

  const reset = useCallback((): void => {
    setSelectedId(null);
  }, []);

  return { selectedId, select, reset };
}