import { promises as fs } from "fs";
import path from "path";
import {
  EmployerPledge,
  MentorRequest,
  OutdatedReport,
  VeteranProfile,
} from "@/types/veersetu";
import { DIGNITY_PLEDGE_EMPLOYERS, DEMO_PROFILES } from "@/data/community";

export interface VeerSetuDbState {
  profiles: Record<string, VeteranProfile>;
  outdatedReports: OutdatedReport[];
  mentorRequests: MentorRequest[];
  employerPledges: EmployerPledge[];
}

const DATA_DIR = path.join(process.cwd(), ".data");
const DB_FILE = path.join(DATA_DIR, "veersetu-db.json");

function createInitialDb(): VeerSetuDbState {
  return {
    profiles: {
      [DEMO_PROFILES.nco.id]: DEMO_PROFILES.nco,
      [DEMO_PROFILES.jco.id]: DEMO_PROFILES.jco,
      [DEMO_PROFILES.officer.id]: DEMO_PROFILES.officer,
    },
    outdatedReports: [],
    mentorRequests: [],
    employerPledges: [...DIGNITY_PLEDGE_EMPLOYERS],
  };
}

export async function readDb(): Promise<VeerSetuDbState> {
  try {
    const raw = await fs.readFile(DB_FILE, "utf-8");
    const parsed = JSON.parse(raw) as VeerSetuDbState;
    return {
      ...createInitialDb(),
      ...parsed,
      profiles: {
        ...createInitialDb().profiles,
        ...(parsed.profiles || {}),
      },
      employerPledges:
        parsed.employerPledges && parsed.employerPledges.length > 0
          ? parsed.employerPledges
          : [...DIGNITY_PLEDGE_EMPLOYERS],
    };
  } catch {
    const initial = createInitialDb();
    await writeDb(initial);
    return initial;
  }
}

export async function writeDb(state: VeerSetuDbState): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DB_FILE, JSON.stringify(state, null, 2), "utf-8");
}
