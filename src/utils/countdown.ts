export interface CountdownBreakdown {
  totalMs: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isStarted: boolean;
}

/**
 * Computes time remaining until the wedding Muhurtham in Asia/Kolkata (IST).
 * Uses explicit +05:30 offset in the target ISO timestamp so calculations remain
 * exact regardless of the guest's local device timezone.
 */
export function getIstCountdown(
  targetIsoWithOffset: string,
  nowMs: number = Date.now()
): CountdownBreakdown {
  const targetMs = Date.parse(targetIsoWithOffset);
  if (Number.isNaN(targetMs)) {
    return {
      totalMs: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isStarted: true,
    };
  }

  const diffMs = targetMs - nowMs;
  if (diffMs <= 0) {
    return {
      totalMs: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isStarted: true,
    };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    totalMs: diffMs,
    days,
    hours,
    minutes,
    seconds,
    isStarted: false,
  };
}
