/** On-device study benefits only; never an identity, owner, or server authorization check. */
const YUSUF_PROFILE_ID = "u_1793471312485_dlv4c";
export const COMPLIMENTARY_CREDITS = 999999;

export function hasComplimentaryStudy(profileId: string | null | undefined): boolean {
  return profileId === YUSUF_PROFILE_ID;
}

export function complimentaryCreditBalance(profileId: string, balance: number, alreadyGranted: boolean): number {
  return hasComplimentaryStudy(profileId) && !alreadyGranted ? COMPLIMENTARY_CREDITS : balance;
}