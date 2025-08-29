import { registerSheet } from "react-native-actions-sheet";
import { SheetDefinition } from "react-native-actions-sheet";
import CountrySheet from "./country";
import LeagueFilterSheet from "./leagueFilter";

registerSheet("country-sheet", CountrySheet);
registerSheet("league-sheet", LeagueFilterSheet);

declare module "react-native-actions-sheet" {
  interface Sheets {
    "country-sheet": SheetDefinition;
    "league-sheet": SheetDefinition;
  }
}

export {};
