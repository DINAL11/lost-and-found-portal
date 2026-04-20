import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { getSpaceType, type SpaceType, type SpaceTypeId } from '../constants/spaceTypes';

const STORAGE_KEY = 'lf_space_type_id';

interface SpaceContextValue {
  spaceTypeId: SpaceTypeId;
  space: SpaceType;
  setSpaceTypeId: (id: SpaceTypeId) => void;
}

const defaultId: SpaceTypeId = 'campus';

const SpaceContext = createContext<SpaceContextValue | null>(null);

export function SpaceProvider({ children }: { children: ReactNode }) {
  const [spaceTypeId, setSpaceTypeIdState] = useState<SpaceTypeId>(defaultId);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw && getSpaceType(raw)) {
        setSpaceTypeIdState(raw as SpaceTypeId);
      }
    } catch {
      /* ignore */
    }
  }, []);

  const setSpaceTypeId = useCallback((id: SpaceTypeId) => {
    setSpaceTypeIdState(id);
    try {
      localStorage.setItem(STORAGE_KEY, id);
    } catch {
      /* ignore */
    }
  }, []);

  const space = useMemo(() => getSpaceType(spaceTypeId) ?? getSpaceType(defaultId)!, [spaceTypeId]);

  const value = useMemo(
    () => ({
      spaceTypeId,
      space,
      setSpaceTypeId,
    }),
    [spaceTypeId, space, setSpaceTypeId],
  );

  return <SpaceContext.Provider value={value}>{children}</SpaceContext.Provider>;
}

export function useSpace(): SpaceContextValue {
  const ctx = useContext(SpaceContext);
  if (!ctx) {
    throw new Error('useSpace must be used within SpaceProvider');
  }
  return ctx;
}
