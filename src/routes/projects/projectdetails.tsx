import type { ComponentType } from "react"
import FunLearnDetails from "./funlearn/details"
import MemoryMazeDetails from "./memory-maze/details"
import CatMartDetails from "./cat-mart/details"
import ChildcareAnalyticsDetails from "./childcare-analytics/details"
import PokellectionsDetails from "./pokellections/details"

/**
 * The "paragraphs of details" section of each project page, keyed by the project's `key` in projects.json.
 * Build each one in its folder (e.g. ./cat-mart/details.tsx) and register it here:
 *
 *     import CatMartDetails from "./cat-mart/details"
 *     ...
 *     'cat-mart': CatMartDetails,
 *
 * Projects without an entry show a "more details coming soon" note.
 */
const project_details: Partial<Record<string, ComponentType>> = {
    'funlearn': FunLearnDetails,
    'memory-maze': MemoryMazeDetails,
    'cat-mart': CatMartDetails,
    'childcare-analytics': ChildcareAnalyticsDetails,
    'pokellections': PokellectionsDetails,
}

export default project_details
