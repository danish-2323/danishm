export type Badge = readonly [name: string, date: string, image: string];
import badge0 from "../assets/images/badges/365-days-badge.png";
import badge1 from "../assets/images/badges/annual-badge-2026.png";
import badge2 from "../assets/images/badges/200-days-badge-2026.png";
import badge3 from "../assets/images/badges/100-days-badge-2026.png";
import badge4 from "../assets/images/badges/50-days-badge-2026.png";
import badge5 from "../assets/images/badges/100-days-badge-2025.png";
import badge6 from "../assets/images/badges/50-days-badge-2025.png";
import badge7 from "../assets/images/badges/nov-leetcoding-challenge-2026.png";
import badge8 from "../assets/images/badges/oct-leetcoding-challenge-2026.png";
import badge9 from "../assets/images/badges/sep-leetcoding-challenge-2026.png";
import badge10 from "../assets/images/badges/aug-leetcoding-challenge-2026.png";
import badge11 from "../assets/images/badges/jul-leetcoding-challenge-2026.png";
import badge12 from "../assets/images/badges/jun-leetcoding-challenge-2026.png";
import badge13 from "../assets/images/badges/may-leetcoding-challenge-2026.png";
import badge14 from "../assets/images/badges/apr-leetcoding-challenge-2026.png";
import badge15 from "../assets/images/badges/mar-leetcoding-challenge-2026.png";
import badge16 from "../assets/images/badges/feb-leetcoding-challenge-2026.png";
import badge17 from "../assets/images/badges/jan-leetcoding-challenge-2026.png";
import badge18 from "../assets/images/badges/dec-leetcoding-challenge-2025.png";
import badge19 from "../assets/images/badges/nov-leetcoding-challenge-2025.png";
import badge20 from "../assets/images/badges/oct-leetcoding-challenge-2025.png";
import badge21 from "../assets/images/badges/sep-leetcoding-challenge-2025.png";
import badge22 from "../assets/images/badges/aug-leetcoding-challenge-2025.png";
import badge23 from "../assets/images/badges/pull-shark.png";
import badge24 from "../assets/images/badges/yolo.png";

export const BADGES: Badge[] = [
  ["365 Days Badge", "27 Aug 2026", badge0],
  ["Annual Badge 2026", "14 Nov 2026", badge1],
  ["200 Days Badge 2026", "1 Aug 2026", badge2],
  ["100 Days Badge 2026", "14 Apr 2026", badge3],
  ["50 Days Badge 2026", "20 Feb 2026", badge4],
  ["100 Days Badge 2025", "10 Nov 2025", badge5],
  ["50 Days Badge 2025", "17 Sep 2025", badge6],
  ["Nov LeetCoding Challenge 2026", "30 Nov 2026", badge7],
  ["Oct LeetCoding Challenge 2026", "31 Oct 2026", badge8],
  ["Sep LeetCoding Challenge 2026", "1 Oct 2026", badge9],
  ["Aug LeetCoding Challenge 2026", "31 Aug 2026", badge10],
  ["Jul LeetCoding Challenge 2026", "31 Jul 2026", badge11],
  ["Jun LeetCoding Challenge 2026", "1 Jul 2026", badge12],
  ["May LeetCoding Challenge 2026", "31 May 2026", badge13],
  ["Apr LeetCoding Challenge 2026", "30 Apr 2026", badge14],
  ["Mar LeetCoding Challenge 2026", "31 Mar 2026", badge15],
  ["Feb LeetCoding Challenge 2026", "8 Mar 2026", badge16],
  ["Jan LeetCoding Challenge 2026", "31 Jan 2026", badge17],
  ["Dec LeetCoding Challenge 2025", "1 Jan 2026", badge18],
  ["Nov LeetCoding Challenge 2025", "1 Feb 2026", badge19],
  ["Oct LeetCoding Challenge 2025", "31 Oct 2025", badge20],
  ["Sep LeetCoding Challenge 2025", "30 Sep 2025", badge21],
  ["Aug LeetCoding Challenge 2025", "31 Aug 2025", badge22],
];
export const FEATURED: Badge[] = [BADGES[0], BADGES[1], BADGES[2],
  ["Pull Shark", "GitHub achievement", badge23],
  ["YOLO", "GitHub achievement", badge24],
];
