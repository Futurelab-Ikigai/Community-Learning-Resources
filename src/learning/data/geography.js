// Geography used for registration and programme reporting. The hierarchy
// comes from the workbook-backed GP profiles shared for the LMS profile section.

import { profileGeography } from './profileData'

export const geography = profileGeography

// Programme states whose district/block/Panchayat list has not been shared yet.
// Learners from these states type their location instead of picking it; once a
// list arrives in profileData.js the dropdowns take over automatically (Assam's
// list arrived in Nov 2026, so it is filtered out below and uses dropdowns).
const statesWithoutLocationList = ['Assam']

export const stateNames = [
  ...geography.map(g => g.state),
  ...statesWithoutLocationList.filter(state => !geography.some(g => g.state === state)),
]

export function hasLocationList(state) {
  return geography.some(g => g.state === state)
}

export function districtsForState(state) {
  return geography.find(g => g.state === state)?.districts.map(d => d.district) ?? []
}

export function blocksForDistrict(state, district) {
  return geography.find(g => g.state === state)?.districts
    .find(d => d.district === district)?.blocks.map(b => b.block) ?? []
}

export function panchayatsForBlock(state, district, block) {
  return geography.find(g => g.state === state)?.districts
    .find(d => d.district === district)?.blocks
    .find(b => b.block === block)?.panchayats ?? []
}
