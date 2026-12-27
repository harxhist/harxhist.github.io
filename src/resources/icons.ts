import { IconType } from "react-icons";

import {
  HiArrowUpRight,
  HiOutlineLink,
  HiArrowTopRightOnSquare,
  HiEnvelope,
  HiCalendarDays,
  HiArrowRight,
  HiOutlineEye,
  HiOutlineEyeSlash,
  HiOutlineGlobeAsiaAustralia,
  HiOutlineRocketLaunch,
} from "react-icons/hi2";

import {
  PiHouseDuotone,
  PiUserCircleDuotone,
  PiGridFourDuotone,
  PiBookBookmarkDuotone,
} from "react-icons/pi";

import {
  SiApachekafka,
  SiGrafana,
  SiMysql,
  SiNodedotjs,
  SiPostgresql,
  SiPrometheus,
  SiRedis,
  SiTypescript,
} from "react-icons/si";

import { FaDiscord, FaAws, FaDocker, FaGolang, FaGithub, FaReact, FaLinkedin,FaX, FaThreads, FaInstagram, FaXTwitter, FaFacebook, FaPinterest, FaWhatsapp, FaReddit, FaTelegram, FaFile } from "react-icons/fa6";

export const iconLibrary: Record<string, IconType> = {
  kafka: SiApachekafka,
  aws: FaAws,
  docker: FaDocker,
  redis: SiRedis,
  arrowUpRight: HiArrowUpRight,
  arrowRight: HiArrowRight,
  email: HiEnvelope,
  globe: HiOutlineGlobeAsiaAustralia,
  person: PiUserCircleDuotone,
  grid: PiGridFourDuotone,
  book: PiBookBookmarkDuotone,
  openLink: HiOutlineLink,
  calendar: HiCalendarDays,
  home: PiHouseDuotone,
  discord: FaDiscord,
  eye: HiOutlineEye,
  eyeOff: HiOutlineEyeSlash,
  github: FaGithub,
  linkedin: FaLinkedin,
  x: FaX,
  mysql: SiMysql,
  postgresql: SiPostgresql,
  typescript: SiTypescript,
  nodejs: SiNodedotjs,
  prometheus: SiPrometheus,
  grafana: SiGrafana,
  twitter: FaXTwitter,
  threads: FaThreads,
  arrowUpRightFromSquare: HiArrowTopRightOnSquare,
  document: FaFile,
  rocket: HiOutlineRocketLaunch,
  golang: FaGolang,
  react: FaReact,
  facebook: FaFacebook,
  pinterest: FaPinterest,
  whatsapp: FaWhatsapp,
  reddit: FaReddit,
  telegram: FaTelegram,
  instagram: FaInstagram,
};

export type IconLibrary = typeof iconLibrary;
export type IconName = keyof IconLibrary;
