import { APP_VERSION } from '@/data/appInfo';
import {
  GameState,
  GameConfig,
  Language,
  ThemeMode,
  Player,
  PlayerColor,
  RoundEntry,
  HandScore,
  RoundEventMetadata,
  RoundEventType,
  SeppukuEventMetadata,
  SeppukuOutcome,
} from '@/types/game';

/** Prefixes of the keys that carry the app version (e.g. `frantic_lang_v1.2.0`). */
export const VERSIONED_KEY_PREFIXES = {
  GAME_STATE: 'frantic_game_state_v',
  LANGUAGE: 'frantic_lang_v',
} as const;

/**
 * localStorage keys. Match state and language are stored under the current
 * app version; older keys (`…_v2`, `…_v1.2.0`, …) are migrated on first load.
 * The theme key has no version because index.html reads it before React.
 */
export const STORAGE_KEYS = {
  GAME_STATE: `${VERSIONED_KEY_PREFIXES.GAME_STATE}${APP_VERSION}`,
  LANGUAGE: `${VERSIONED_KEY_PREFIXES.LANGUAGE}${APP_VERSION}`,
  THEME: 'frantic_theme_mode',
} as const;

/** Compares version suffixes ("1.2.0", "2"); non-semver legacy suffixes sort first. */
function compareVersionSuffixes(a: string, b: string): number {
  const parse = (v: string) =>
    /^\d+\.\d+\.\d+$/.test(v) ? v.split('.').map(Number) : null;
  const pa = parse(a);
  const pb = parse(b);
  if (!pa || !pb) return pa ? 1 : pb ? -1 : 0;
  for (let i = 0; i < 3; i += 1) {
    const difference = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (difference !== 0) return difference;
  }
  return 0;
}

/**
 * Reads a versioned key. When it does not exist yet, the newest value stored
 * under an older version of the same key is moved to the current key and all
 * older copies are removed, so upgrading never loses a saved match.
 */
export function readVersionedItem(key: string, prefix: string): string | null {
  const current = localStorage.getItem(key);
  if (current !== null) return current;

  const legacyKeys = Object.keys(localStorage)
    .filter((k) => k.startsWith(prefix) && k !== key)
    .sort((a, b) =>
      compareVersionSuffixes(a.slice(prefix.length), b.slice(prefix.length))
    );
  const newestKey = legacyKeys[legacyKeys.length - 1];
  if (newestKey === undefined) return null;

  const value = localStorage.getItem(newestKey);
  if (value === null) return null;
  localStorage.setItem(key, value);
  legacyKeys.forEach((k) => localStorage.removeItem(k));
  return value;
}

export const INITIAL_PLAYERS: Player[] = [
  { id: 'p1', name: 'Player 1', color: 'red' },
  { id: 'p2', name: 'Player 2', color: 'blue' },
  { id: 'p3', name: 'Player 3', color: 'green' },
  { id: 'p4', name: 'Player 4', color: 'yellow' },
];

export function getInitialGameState(): GameState {
  return {
    players: [
      { id: 'p1', name: 'Player 1', color: 'red' },
      { id: 'p2', name: 'Player 2', color: 'blue' },
      { id: 'p3', name: 'Player 3', color: 'green' },
      { id: 'p4', name: 'Player 4', color: 'yellow' },
    ],
    config: {
      targetScore: 154,
      presetName: 'medium',
      roundLimit: null,
    },
    rounds: [],
    activeRuleCardIds: [],
    isGameStarted: true,
    isGameOver: false,
    winnerId: null,
    isContinued: false,
  };
}

export const INITIAL_STATE: GameState = getInitialGameState();

export const MIN_TARGET_SCORE = 50;

const VALID_COLORS: readonly PlayerColor[] = [
  'red',
  'blue',
  'green',
  'yellow',
  'purple',
  'orange',
  'white',
  'black',
  'cyan',
  'pink',
];
const VALID_PRESETS: readonly GameConfig['presetName'][] = [
  'short',
  'medium',
  'long',
  'custom',
];

export const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

const isFiniteNumber = (v: unknown): v is number =>
  typeof v === 'number' && Number.isFinite(v);

const VALID_EVENT_TYPES: readonly RoundEventType[] = [
  'identity-theft',
  'seppuku',
  'late-joiner',
];
const VALID_OUTCOMES: readonly SeppukuOutcome[] = [
  'risk_number',
  'risk_special',
  'no_risk',
];

/** Seppuku choices without the entries that cannot be read. */
function sanitizeSeppukuChoices(
  raw: Record<string, unknown>
): SeppukuEventMetadata['choices'] {
  const choices: SeppukuEventMetadata['choices'] = {};
  Object.entries(raw).forEach(([playerId, item]) => {
    if (!isRecord(item) || !isFiniteNumber(item.points)) return;
    const outcome = VALID_OUTCOMES.find((o) => o === item.outcome);
    if (!outcome || typeof item.playerName !== 'string') return;
    choices[playerId] = {
      playerName: item.playerName,
      outcome,
      points: item.points,
    };
  });
  return choices;
}

/** Details of an event entry, or `undefined` when they don't fit its type. */
function sanitizeEventMetadata(
  eventType: RoundEventType | undefined,
  raw: unknown
): RoundEventMetadata | undefined {
  if (!isRecord(raw)) return undefined;
  if (eventType === 'seppuku') {
    return isRecord(raw.choices)
      ? { choices: sanitizeSeppukuChoices(raw.choices) }
      : undefined;
  }
  if (eventType === 'identity-theft') {
    const {
      lowPlayerId,
      highPlayerId,
      lowPlayerName,
      highPlayerName,
      lowScoreBefore,
      highScoreBefore,
    } = raw;
    return typeof lowPlayerId === 'string' &&
      typeof highPlayerId === 'string' &&
      typeof lowPlayerName === 'string' &&
      typeof highPlayerName === 'string' &&
      isFiniteNumber(lowScoreBefore) &&
      isFiniteNumber(highScoreBefore)
      ? {
          lowPlayerId,
          highPlayerId,
          lowPlayerName,
          highPlayerName,
          lowScoreBefore,
          highScoreBefore,
        }
      : undefined;
  }
  if (eventType === 'late-joiner') {
    const { playerId, playerName, startingScore, highestScoreBefore } = raw;
    return typeof playerId === 'string' &&
      typeof playerName === 'string' &&
      isFiniteNumber(startingScore) &&
      isFiniteNumber(highestScoreBefore)
      ? { playerId, playerName, startingScore, highestScoreBefore }
      : undefined;
  }
  return undefined;
}

/**
 * Validates and normalises an untrusted game state (localStorage, JSON import,
 * undo snapshot). Returns `null` when the payload cannot be repaired, so that a
 * corrupted save never crashes the UI.
 */
export function sanitizeGameState(input: unknown): GameState | null {
  if (!isRecord(input) || !Array.isArray(input.players)) return null;
  if (!isRecord(input.config)) return null;

  const seenIds = new Set<string>();
  const players: Player[] = [];
  input.players.forEach((raw, idx) => {
    if (!isRecord(raw) || typeof raw.id !== 'string' || !raw.id) return;
    if (seenIds.has(raw.id)) return;
    seenIds.add(raw.id);
    const name =
      typeof raw.name === 'string' && raw.name.trim()
        ? raw.name.trim()
        : `Player ${idx + 1}`;
    const color = VALID_COLORS.includes(raw.color as PlayerColor)
      ? (raw.color as PlayerColor)
      : (VALID_COLORS[idx % VALID_COLORS.length] ?? 'red');
    players.push({ id: raw.id, name, color });
  });
  if (players.length === 0) return null;

  const rawTarget = input.config.targetScore;
  const targetScore = isFiniteNumber(rawTarget)
    ? Math.max(MIN_TARGET_SCORE, Math.round(rawTarget))
    : 154;
  const presetName = VALID_PRESETS.includes(
    input.config.presetName as GameConfig['presetName']
  )
    ? (input.config.presetName as GameConfig['presetName'])
    : 'custom';
  const rawLimit = input.config.roundLimit;
  const roundLimit =
    isFiniteNumber(rawLimit) && rawLimit > 0 ? Math.round(rawLimit) : null;

  const rounds: RoundEntry[] = [];
  if (Array.isArray(input.rounds)) {
    input.rounds.forEach((raw) => {
      if (!isRecord(raw) || !isRecord(raw.scores)) return;
      const scores: Record<string, HandScore> = {};
      Object.entries(raw.scores).forEach(([playerId, score]) => {
        if (isRecord(score) && isFiniteNumber(score.totalPoints)) {
          scores[playerId] = {
            ...(score as unknown as HandScore),
            isWinner: Boolean(score.isWinner),
          };
        }
      });
      const {
        eventType: rawEventType,
        eventMetadata: rawMetadata,
        ...entry
      } = raw;
      const eventType = VALID_EVENT_TYPES.find((type) => type === rawEventType);
      const eventMetadata = sanitizeEventMetadata(eventType, rawMetadata);
      rounds.push({
        ...(entry as unknown as RoundEntry),
        ...(eventType && { eventType }),
        ...(eventMetadata && { eventMetadata }),
        roundNumber: isFiniteNumber(raw.roundNumber) ? raw.roundNumber : 0,
        timestamp: isFiniteNumber(raw.timestamp) ? raw.timestamp : Date.now(),
        scores,
      });
    });
  }

  const activeRuleCardIds = Array.isArray(input.activeRuleCardIds)
    ? input.activeRuleCardIds.filter(
        (id): id is string => typeof id === 'string'
      )
    : [];

  return {
    players,
    config: { targetScore, presetName, roundLimit },
    rounds,
    activeRuleCardIds,
    isGameStarted: true,
    isGameOver: Boolean(input.isGameOver),
    winnerId: typeof input.winnerId === 'string' ? input.winnerId : null,
    isContinued: Boolean(input.isContinued),
  };
}

export function loadSavedGameState(): GameState {
  if (typeof window === 'undefined') return getInitialGameState();
  try {
    const stored = readVersionedItem(
      STORAGE_KEYS.GAME_STATE,
      VERSIONED_KEY_PREFIXES.GAME_STATE
    );
    if (stored) {
      const sanitized = sanitizeGameState(JSON.parse(stored));
      if (sanitized) return sanitized;
      console.warn('Saved game state is invalid; starting a fresh match.');
    }
  } catch (err) {
    console.warn('Failed to parse saved game state from localStorage:', err);
  }
  return getInitialGameState();
}

export function saveGameStateToStorage(gameState: GameState): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEYS.GAME_STATE, JSON.stringify(gameState));
  } catch (err) {
    console.error('Failed to save game state to localStorage:', err);
  }
}

export function loadSavedLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  try {
    const stored = readVersionedItem(
      STORAGE_KEYS.LANGUAGE,
      VERSIONED_KEY_PREFIXES.LANGUAGE
    ) as Language | null;
    if (stored && ['en', 'de', 'it', 'fr'].includes(stored)) {
      return stored;
    }
  } catch {
    // fallback
  }
  return 'en';
}

export function saveLanguageToStorage(lang: Language): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEYS.LANGUAGE, lang);
  } catch (err) {
    console.error('Failed to save language preference:', err);
  }
}

export function loadSavedTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'system';
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.THEME) as ThemeMode | null;
    if (
      saved &&
      (saved === 'system' || saved === 'light' || saved === 'dark')
    ) {
      return saved;
    }
  } catch {
    // fallback
  }
  return 'system';
}

export function saveThemeToStorage(theme: ThemeMode): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  } catch {
    // ignore localStorage quota errors
  }
}
