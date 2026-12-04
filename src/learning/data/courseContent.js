// External programme content inventory.
//
// The source files stay in the shared Drive folder. This manifest stores only
// small references, so DOCX/audio/video bytes are never bundled with the app.
const driveDoc = (id, contentHref) => ({
  href: `https://drive.google.com/uc?export=download&id=${id}`,
  viewerHref: `https://drive.google.com/file/d/${id}/preview`,
  ...(contentHref ? { contentHref } : {}),
})

const driveVideo = id => `https://drive.google.com/file/d/${id}/view`
const driveVideoPreview = id => `https://drive.google.com/file/d/${id}/preview`
const youtubeVideo = id => `https://youtu.be/${id}`
const youtubeVideoEmbed = id => `https://www.youtube.com/embed/${id}`
const driveImage = id => `https://drive.google.com/thumbnail?id=${id}&sz=w1200`

// Video-only courses from the module sheet. Their overviews, objectives
// and test questions arrived later and live in public/course-content (see
// localOnlyOverviews); SLMs for these courses have not been delivered.
const youtubeOnlyVideos = {
  M06: { gu: 'hQrGc1iQECA', as: 'irWJtWJMMzI', or: 'kJgn1Z-pKaU', te: 'Dwm1fOIAGqE', hi: 'v5FedCjj_GA' },
  M14: { gu: 'nr0iJVnNFiE', as: 'MCCER2haSko', or: 'RHVT2HotLiA', te: 'fmlpMM8Gfp8', hi: 'cbdZd6S26mE' },
  E02: { gu: 'eqMmr5fFJ5Q', or: 'ZWCVtofGHHs', te: '9hixQp1-NWs', hi: 'nJbsUHd_xOg', en: 'ORZ0ig9bpIY' },
  E03: { gu: '6Cw44b9jYMY', or: '2t_UE2w1W08', te: 'ckiLWoCM0ro', hi: 'ayn9tOcTQVw', en: 'N8IZb56q3NQ' },
  E10: { gu: '_rgKkDLvr5Y', or: 'UGWfPhi5LBo', te: 'v8V0pAnXcX8', hi: 'XoQsNiw6628', en: 'SdbLigX-K-g' },
  E12: { gu: 'PId-ol3lNGM', or: 'pNlvJuaCYWU', te: 'rRg_dk0R-Ac', hi: '9jGM0vk3inw', en: 'bMumzlaDCpc' },
  E13: { gu: '7gVrdBsRpZM', or: 'muuchanh5Tw', te: 'fr1wO1vnVC8', hi: '6nD4Z4bJQpE', en: 's2hIzsnBtz4' },
  E15: { gu: 'Vzdp88Glwbk', or: 'oeir8kUuslc', te: 'OkRstb814rc', hi: 'y0WDjIaaeHE', en: '8rfWeOa5gCE' },
  E20: { gu: 'b-tPjVXaCYE', or: 'DUq4VVz2Zxk', te: 'aDnqKwLUHcQ', hi: 'o5N2CWEcDrI', en: 'A-TeaSq-Ung' },
  E21: { gu: 'KdjC_MYmtSQ', or: 'tQEDI5TCFcQ', te: 'Si8h_WmgQtk', hi: 'aEjDz_DjaKs', en: 'AvTEWA4Qqhc' },
  E22: { gu: 'g_37-kFBedU', or: 'B9SNh58_QJA', te: 'Nb9AAiT52LU', hi: 'D_IFPOm_i60', en: 'iY2mSKbRjqQ' },
  E24: { gu: 'XkCjjJJC3nc', or: 'XmJPasDDltY', te: 'jv9Jt59QIuE', hi: '-XMJtmqVk2Q', en: '88lXk6jhJ5U' },
  E26: { en: 'KcTup4EKSPU', hi: 'DszrkpHtQZA', gu: 'Ile5__88Enc', or: 'Fw657-kP6bQ', te: 'giHv4zZ27jg' },
}

// Podcasts from the shared "Podcast" Drive folder: "14 MODULES PODCAST"
// (Hindi, Gujarati, Odia and Telugu sub-folders) and "26 New podcasts" (one
// folder per elective). Kept separate from programme content because several
// courses have a podcast before their documents are delivered. The Drive IDs
// record where each episode came from; the site plays the bundled copy under
// /course-assets/podcasts, because Drive refuses to stream into a page's
// <audio> player.
export const coursePodcasts = {
  M06: { hi: '10zZuNEUoNGkEHKT8uoxs8_kdg-c-X5u5', gu: '1qKjCutENCCaSHNYTGMDJhmokVzXvnsED', or: '1XpW09TCtz6vDqGUvQpcSFkvgtrL1ayHx', te: '13qIrsdlycJIAF4FDK3PexiuLd_fT4QxL' },
  M14: { hi: '10-qDLmCFAaZmOW37eZI-kaiNX3deNlGO', gu: '1FJgFxQaM7uJ-pOlEeTvkZeBx3KDTeWXZ', or: '14ozdmB7WtsAbZDPTBzicTkkICRJmTOlW', te: '1nYuHgHjKfa02rL0aHU4L0DMAXbj0Q_sI' },
  E01: { en: '1GEnAnxWkrvdQciWFAbx66_iplRBd2V9I', hi: '1ym5BloxMqpN8DdHeoFsOOCzI27zSiOHz', gu: '1JP_L1nF9Op5ALHcyLj4Mu0KDhf5xzQNd', or: '1UG-bZGsHyZS_ilSgYeAEs_UPED4NTH7z', te: '1Tuuc0DbFA3x9WeL8u_wK4vY66ZGpR1H6' },
  E02: { en: '1UJrZ9cWjr_pVkYOaOfgiyPUexu5FJb_2', hi: '13moDRdhMo2bxVhqUq01uAcx2YYzn1jpk', gu: '1ow7VNkWLc02akRFPMnyvjK402XY3QoAG', or: '1poirHeGcZJ9n6euRW91C9jKOuR5ubLTi', te: '1JI5HqEwOD8B3MsPw7phJfnGVa4uUjxz_' },
  E03: { en: '1phjVqtvBj_AoznAAtUJsbSPgzUFitfL9', hi: '1wiOMP8Jn0srQF0a7Xv_13ri8kpWLfVbF', gu: '1ZLPIfc-x9oRb3LKYZu4Eyisxb9ggj9Y2', or: '1ryxeT3UkpENlz95BgK3uTpnuaiGmzJ3P', te: '1VlwuadRGzHydYlaR7Ir31iKqw4ImkOFH' },
  E04: { en: '1oZc3XXfJvHhZsX0kOUSd9-SHmdWHFXZ5', hi: '1cYHWHQy0Xp06zi5NG2F2ecXlmz9uG_lU', gu: '1-0dc4hWpTzOhMnwMAh-wqjCntYepkt2B', or: '1R4tM2gus4su4Cu8ZCX9AQfV0hIdFtz0n', te: '1XSHl-lCrFAxHuwvfnKsuDxecCn91cgy8' },
  E05: { en: '1uVdhCoXxiBPNmbxw3cD04fxBtAMnkSAe', hi: '1YkNG3zKzA-IJ_9AhImMGN9wp_vz5gdyS', gu: '1PnqarAoHXMrKBn_T_rUNj_1tNtOdMlHx', or: '1wNSR34yPv8FjiDufVsnjccUzRvduo3B2', te: '1_fQz042BHJC_CTOquLsJySgSQvFQduAw' },
  E06: { en: '1nskUy3ZvqlWv3hdsynnT1CLzbwb2h5ng', hi: '1A8L_vfSWwuM_FK4yrfjrWwIImLpu9_ls', gu: '1xo-kcy1d2XG8u5EOb3oE6XOaj3KYumrd', or: '1yHmqqlgbY79WR-zHVfO0lOkv8wGhPd4R', te: '1ZJeqlQL0o2i-sI_KFrfzSefsmMbdtwxS' },
  E07: { en: '1L-2FKi2ZimMR7qZr45iaFF-eVo6X9rnO', hi: '1H4fYyuF3zsepc3UlBCNggHMFF7ioUa8M', gu: '1ObuMQu01bcuErQGUc_rEsFq7C52aMFhf', or: '19XcxKypylml7uQgrvQz_tfEH2A-R0MB3', te: '1SK-e08k9r0FMFEVo4i26tZs8J0Um0aFw' },
  E08: { en: '12GX9Ab9EYvspQusVG6cqBFaLRuGIfSOv', hi: '1QHM46FFdiztpkmLJRIxM7L1bxr9Hv7Pt', gu: '1g7ID3ux-UAU9uhBheJbtRLCn14IFYziW', or: '1gQmT7Gt-AUbphIBSZOUiDwvSpXTMWV6k', te: '1vV8LBzaPoOZif6ULf0lvRt2Q0YYI6Fow' },
  E09: { en: '1F_bnUdPnu3rNRb6OsWnQdp3WEEREenzV', hi: '19bO-Hkba1nS2WJrkEgPmehvX9ceo8vWF', gu: '1nLLNEZBw9wDrEB0zPmMSBqqB3ipdbXp5', or: '1chp6EhTKuDdcopIJ61XphUj-tnzKaCqQ', te: '1LWfjCp7daWygzOujgsAr3JuEeE40DiqB' },
  E10: { en: '1P28X_INFDo3vIShLjSw57ZMmfVTL-Vsg', hi: '16RqRhRJi9j46jFddcDA9mobumiH_NDyx', gu: '1VZgEbP8KjJ1z8wZ10bTQEE1vIg55GopL', or: '1v_msAocYY9jCs3px_ToApa7XBTJ--4kR', te: '1PFAz_pmKZ5ZQ8nQPi3oFYR_JlG33SXSt' },
  E11: { en: '1PElzvw4JMc68gEDEzjvppOSV71TcN27P', hi: '1YHR-uXBQAEBglHlfDcLy-Aja7427MXo4', gu: '1Ee3jTu3ir3YStIpmogosF6k1hTyfPQ6v', or: '1bj36s-_Bh8tzrEQAlCUx4RWKV714XUJJ', te: '1kTpIQWzMMrojHzkauHH134l9H-Ur_nUG' },
  E12: { en: '1dwO62CxhsN7SF6WR162a8oalbN2yJ-TQ', hi: '1zDzKlMqahGc4537WZU98CSe7RpVXgu94', gu: '1HFEu9geNdfgMVGqzdWt6uzdA14GAePiI', or: '1NP8klo9VtaH6ot9Gl4knsejf4LYDUfuP', te: '1AbdzZ0wxlLrPuu8SBE_ZZPTA1Prd0tX2' },
  E13: { en: '1YuksD8b7NLAQY-DzFgm-s4MqiMwsCxKB', hi: '1HCZba3O8hAKzFYRLg45ehmyC1bXpISMx', gu: '1I18m6kHV3u8Q51k_LCz09OsjOt8mKGHj', or: '1SSH0ayHJR1RExzRVYR4d_tXdh1WrQCru', te: '1YSLuVc9t6d2fZkun37wBU_tl7sicDKnv' },
  E15: { en: '10nmd4OjvQoeK_4mcmBS8x1T6vGYzpGcf', hi: '1uSDm_zLcOylmDQKG-nEeAbUvcTBSA7EI', gu: '12LN0cOIHkFP5sne2KEuGhi0m2DfSw1Ai', or: '1HeOYRDij5pz7FPxLiYSfC4Sz2ADeVcFw', te: '1GcZyqu1Lh2MW16m8zxxL7e7jv68jqfpl' },
  E20: { en: '1m7LjleN7Eoh0WjCC3k5HNr9FsOecBBYG', hi: '18A7_7gEBDVzDz6hZSzeYPHtFpAFYrnoi', gu: '1hmPHg3J76CDnUAjO1WQYGVKciUS6q2rT', or: '1UGRDN3TrxUpUcV9o6Y3pKA77mc5se7_8', te: '1LwwD-9ZMYmMpfC9vCdPce4OmDD2vR9kF' },
  E21: { en: '182Mw45I34XyKaAFGiuC0JJr1gxSlpNaI', hi: '17AmSdbkmSFyj7tHTrxZoUuapTe_j7YEq', gu: '162JpKkQg3o9H_c_C96scUgZWRbNlh5_x', or: '1FGPNiH8Eot4cHf18c9k6zKg8llvQKfo9', te: '1ZQL304QFmCU07JAqHD2a7_Bobch1Xw2R' },
  E22: { en: '1BZM3AdpoEH0zhTv6oOxm-ksBgdZT3tSo', hi: '1TDpbN-yr73OP_y455cAk0LeKcq-cvo0X', gu: '15EeIukG_hHLYl7U-3FnfUswLj3xrUU8I', or: '1V2qqNHDOIqyKwodCk1cT8LRRKDvptBnx', te: '1VXI3ZFtEl1g1HHs5msER4MDnUUowpF9a' },
  E24: { en: '1LwzmXZl0oIyAhYZnb9NL2XTgCz3iysta', hi: '1IzXli4Qhq8wlC-qZdfbtSvvrWd8iQxhc', gu: '1NM8xOU8tTLlZTif5zcHYsLW2B4J9HNG2', or: '1sW7MlXKepv1AnYoD9WnCGq5lJ-s332eZ', te: '1dE1VlU7MVA-mIsMYvsHP6xjsboNonusA' },
  E26: { en: '1fB9_xkD_Je_5hV44maZwnM4UM-z7jEgD', hi: '1W7-89lUZiDf-Hk_ntGCTiXqXx4FBOvyD', gu: '1cwIXb8tJBqI20Tdv6hWzu_SXdK3gjEi0', or: '1WXmJl3N20IcRr2G8nYvYPMTCpZAbzv2_', te: '1bctWApb4E0UdsFGS4RUThdaCxOzEfkGw' },
}

// Bundled podcast files are named after the course and language that use
// each Drive file.
const podcastFileKeys = {}
for (const [code, languages] of Object.entries(coursePodcasts)) {
  for (const [language, id] of Object.entries(languages)) podcastFileKeys[id] ??= `${code}-${language}`
}

export function podcastHref(code, language) {
  const id = coursePodcasts[code]?.[language]
  return id ? `/course-assets/podcasts/${podcastFileKeys[id]}.m4a` : null
}

export const programmeContent = {
  E01: {
    en: { about: '1p3nDbDF2VD3KKoyXML-Wk601IyoOibjO', slm: '1nEGFZdUH6JEJilhaC1EggrbVO7n4XkYj', youtube: 'EhG8jyKrqBc', video: '1Zl7szAPGKJnUpG9qqqo5YpFh6ljsbgWH', remoteOnly: true },
    hi: { about: '1qZvlUoOJr2t9KuODJWyWdKWOvGnWfCLi', slm: '1T9IsywjKHQniZHC_R_Ix45jlduei3v4J', youtube: 'PiUk7pFu3xo', video: '1TCPEUPn3u0JfqiYW1EXKjqIaRW_N5lUy', remoteOnly: true },
    gu: { about: '1IM9H7WZX_wUSbwE7KfgPyEgoed82idZp', slm: '1xrzjFCxp-Pf1t4EkByTu5fTAqWxoXHmF', youtube: 'u5d9BoeFq_I', video: '1bzCKjeTNKXXuIzD8c_6E4f8TMEtt92ar', remoteOnly: true },
    or: { about: '1gpTAHD9_l0mbi5vpEDcyt3AJ0Dqw6hZG', slm: '1ZlrrOOCQhyq5CBHgk5iXLa4aPEUdmOuw', youtube: 'th3U_Mj4G1o', video: '13mZD9MffynSm9vnlRR2FM3V36Upuc_mH', remoteOnly: true },
    te: { about: '1iTDSDe-d2wfq3LGiUBSP09cXR0gIHon5', slm: '1o9j8LsMvLYT-9febwoLewKp6ApidKeKE', youtube: '1XTmUEy0G74', video: '11cInVEGKUS5sZH0eJOcBGcUEuAXJBZFd', remoteOnly: true },
  },
  E04: {
    en: { about: '157GkF1PMMMTyMzRdxTcUIrbjnEvrvU0N', slm: '19UIBLxWd9Izygfc5rItjxyYl3tilv8un', youtube: 'PXLDImaniIs', image: '16FWVXmDeyoOMb_WzaVvNa1ifMpwUNKJl' },
    hi: { about: '1UpZxDkyCE0hfHH5lIj_qhRIooaonguf4', slm: '1u8ui8vYSuJ9vO65MjtskE1RKZrW_xzdZ', youtube: 'ruGt25KQLmQ', image: '1Z_aBQPMT0OhoWClsf3fRRo7SqhZfQ47K' },
    gu: { about: '1C_YOd5Kn19U_U24aIoE2Y1lq7aDnDyCM', slm: '1WfnwrNFmdWRYnwyjjTlwD4kXPIt0IIHD', youtube: '2k6-c87nyno', image: '10mtum8IEMGEvP7bbPZt5Rdj1P3MHc-TA' },
    or: { slm: '173LwowRpYylDwYvB-3U3VFKPU88PxKTe', youtube: 'UmUZGjKewPY', image: '1alZ2lq39yHTxEwJEe1wIerMO_6YkILh6' },
    te: { about: '1PpqOiVAFrFon4AxMBL4_5--1WU20kjfU', slm: '1KxdyMlmNyWR3ZQ4aCshUs_jSWAh_DC3k', youtube: 'roMyaG5i5Js', image: '1J4nWafAXyCCzUtAsNy1I3Z8mNoK8g81J' },
  },
  E05: {
    en: { about: '1aW0NWtGbZpA9j5wORo44Riwu60lMthGs', slm: '1ZajYd9DLCYkSqM0EXv6K2VVJTniJrEqG', youtube: '9QWpnCYVrt0', image: '1U1QH_J_w0S64m6dFDGHnkTwi9KnRvhic' },
    hi: { about: '1_6sYCWHeO5zCQP3jT_bs9GwMDEQiuvAZ', slm: '1QUnm_Dr3lHKRr0i270mgC_BHgl5-s8tZ', youtube: 'Zy7GredzRXc', image: '1kOXARYkEilGrhfZZLUPbhIAD18dZQ2vB' },
    gu: { about: '1gBycssa5ZB3kiNW9dGVbg01al0cp4cHz', slm: '1zNvVEGJL3VmGyUUgwyxNP2uCnmyjEh0B', youtube: 'L1cehQlhZXs', image: '1zMAq17Ivs-evAas_U6Ez7CcaadPVBFr0' },
    or: { about: '1LfA4guI4LtDrsfzaFosKhPUKy66nvDO1', slm: '140fkhJmQnaz09Fc06ECmSzC1RLMIQJ37', youtube: 'nOB3zdCOh_4', image: '1J9GgTVGTxZrbm64VkdY-WhnsOk2_peuN' },
    te: { about: '117jCKH8S8uj2zpLXkxbH9tEQ7qyBo_Oe', slm: '1QaG3Rv69Ys3wraXwPsLKzzfdr6TAgDno', youtube: 'nvbWhGm7vps', image: '1SnjUrYys_RfyzAqIj9YPaMrHCqTm6U6M' },
  },
  E06: {
    en: { about: '1i-W7PYhs-SWNha8nz0jBoI-6-JElfyEU', slm: '1ihKxK7UiGGLRiS7meDl5tl0yVHi3NQ_J', video: '15t3kE_wpRh9W-_nB86WyPyARJ1k5AOQE', youtube: 'wEOPmA0-hpg', remoteOnly: true },
    hi: { about: '1krNWSX2AgHHteS-CRWnF2IdwY1AOuS5X', slm: '1lgcsYsg911iWUkUkfQ8rfCEdEyWQSdX6', video: '1-V6Vc85btNV7kbq8WFpuYWwpCtMfgxsQ', youtube: 'oV0_bhQ-Q4A', remoteOnly: true },
    gu: { about: '1NWNx2qdWx8sHN_1MMqFVV9EhrBgwmVxg', slm: '17vdVEPvX01WSPLRQLxnyGB0RaVJXAQ_z', video: '1GuliPwPrFn_pDpeb60FCBEABgSTVD037', youtube: 'YuLDCx-t748', remoteOnly: true },
    or: { about: '1Q5vLQAnIOknEdUNIYB-HIelIpS59l2mW', slm: '1l4Ae6GQi0fECewooHVok-GKz6hUPC1w_', video: '1ViW5JlBpcq7zNALg2D__xX9nWhMM1j-l', youtube: '5ks7G2RjbMY', remoteOnly: true },
    te: { about: '103Ryd2qfGsqjJTH7kiRd8SeJo0Qvs0U0', slm: '1URmwAraBkp6EjWWmfuGtkCx6tOWyTmK2', video: '1VdWv5hnlBdXDSVZYAw6eCMbj-xloNrqf', youtube: 'NVgAJJpkRZI', remoteOnly: true },
  },
  E07: {
    en: { about: '1covgK2z8kA3YOsxpuft8tN2MvKgKHWsk', slm: '1sh5NFkt_CkNxoCbqB9CoKaXkI-8X0w_R', video: '1r-pHnqJxGO2ed8NKUhJ6UYFgYGXgYFBj', youtube: '74gk8QNasRg', remoteOnly: true },
    hi: { about: '1KnKWUs8GaCQ7tExLWkhLFh4T-9n8fZZ1', slm: '1L3X4jXsp1VsMx4Dn1MAOjXnuNqoUBeHa', video: '1np1-4oBiptxdTeoYNXnRoYBnQ97hT5qh', youtube: 'BQJoIoYM9WM', remoteOnly: true },
    gu: { about: '1TwafvBeRUGR4Qc8gmNSc4m4pNYrvCT87', slm: '1Crhg7ExkZfRc1B4Q9rWAQQWo2Ns7Gr_I', video: '1A0_sXXHx-QCG0LUfCl72W7DsOez3izz_', youtube: '_-2c5LmDrCs', remoteOnly: true },
    or: { about: '1eiYkmeAbc-455ubpN-r3EVSugGFm0MdY', slm: '1JiwOJ4p-tQbqOhMg6Ta-D9hmp7YCbnBo', video: '1k3wL-OqFVEts0ohAtrj5OwxqPYSUSmf9', youtube: 'brXAmzcD6pI', remoteOnly: true },
    te: { about: '1NeKxPKsEd-SwzJMRA4g0y3CLqqBLXdAV', slm: '1GHcA0oCWgSO2fTuB7_z_5TRkhgE7_idG', video: '11_mw_lbJdcg4VSHlNshmlt-3wvwa0-12', youtube: 'zCWDWnKNyxk', remoteOnly: true },
  },
  E08: {
    en: { about: '16zYcc6H9PKtbP1IFKGY6wMpoOOLFt9l5', slm: '1EtTMXEFJlnYyGcSnVwultSbK6zibGiOd', youtube: 'DhsPwN4ptcA', image: '1xlhWBlWHSdrMrrmzmzAPYXlHuV_LTEWu' },
    hi: { about: '15hQntawEZwuKfPvCqtQo2OrBrJ5xQisL', slm: '1QRd2Nl--d01gADpwAMrwMdzM--zMeRhk', youtube: '-qaHYD3JdlY', image: '1kQdJFRydKjWAfUWvkdATOCuhKBBjvs17' },
    gu: { about: '1via4IsCmLaAbYHORV0he5q4SpKFLUwaH', slm: '1Z2IvymvElSq5VrYIOn__DZ8RREsK5Wwg', youtube: 'kAETu7i7BGo', image: '17ZWQDQlNLvvQ42CG_UPMWugBUXlk-c73' },
    or: { about: '1A2B4DijGkPCqcv3MPJ1qStGl9GGdfU2f', slm: '1kv9NmBbZWN_pNXj9dhWljVfj2K0zEynL', youtube: 'bpAslZi62K8', image: '1aQ4m_nOtbqnA2478J6eBwieM9YwXf8Zg' },
    te: { slm: '1Hc11eClOMPxtU4Y3V367AbqvFSgCdC8j', youtube: 'leKdSwlosjE', image: '1cy4v4k9HRNB_eehCGdJVNsia6k147MgS' },
  },
  E09: {
    en: { about: '1frSdBBH-aXx8iLbFixEcX883TonwL2bR', slm: '1Kn3qhWAViHommUDL6zts0llLO3lVyBtW', youtube: '23-J9p7sXMA', image: '1S359eh-xgfqwkJfBfMvXMDQmKvPc0QhX' },
    hi: { about: '1Z6WVLSD3R73Uuim5g_toYW62Q0sDaILi', slm: '1NwBmsPkCnNbu7zrFkDzZWXvP-UN2ivuH', youtube: 'rf7ykGqhAi8', image: '1ba-Dt_wEREhVJqDUcURcBeTtPzh9y6Sd' },
    gu: { about: '1ugjpiK6BQ4slmzKnNsBV265cCCrSotQ_', slm: '1uSPBJOcu34mxr2elnk9cIuvvk4JMkfsT', youtube: 'iKtgU-DXzGc', image: '13CvQ9FrAiKbowh8owQsCDwmXpZ2YxNnP' },
    or: { about: '1TtiSWbmXYEhWRfLOCXJtRiKlcy8UM_Tg', slm: '12lEASckJrWn1vRDJuV_jPGfAvX5aaIiB', youtube: 'gFNZFsvAFbY', image: '1fmbofF1I3gN0a_YGR8IfdCQWyuQE3qRs' },
    te: { about: '1m-DRES4GAMbkMJd2J-M1JcjBm-UznK5h', slm: '1x7aSrO35p30uvmK0eEgvwOiQ7T-hrgMO', youtube: '8qHYKiihMDA', image: '1KqpslK8P4CXTxa7i7gfKJ_NOLVjuzlL2' },
  },
  E11: {
    en: { about: '1B2SEX-CLqry_dMIXJ-Fh6Es0IHCuGbD0', slm: '1feRpq90zQDQy0kvMJuL_dcCMHhtCYDX3', youtube: 'tpdwiOpN_gM', image: '1EGOg77Dgd2DXJVmZBA1lpvkya03qkwnE' },
    hi: { about: '16vdi81kmRaPwMnTQNyeltHrFCho_BrFS', slm: '1Usv94H5ShitAwUH7YZBHLiZEa0xcggCi', youtube: 'dJzYrMC5mPw', image: '1E5m9PeMf9xlJibxTcHnedSGI13UTCY8L' },
    gu: { about: '1hvGAkJujS7EmQU7GhQ2TLUuHDPrcysLr', slm: '1FV18lXY0-xqObZ1mIHfaywLCC2DHXawK', youtube: '1irEwz1JJOM', image: '18qZsdmaAqzPk7Ld6KxVzTU5KNQunh9fn' },
    or: { about: '1YHNWnPW9TIUrzga8Q-vNrV9Dwj_sziA9', slm: '1F9RHnx5a2KpFRPNhrfY9sWt6vctymv3Q', youtube: 'W6cGojPq_pI', image: '1ITLdwQzH7QTcnfIKuTMJ4VCep_SZWz9b' },
    te: { about: '1BE5XpMHHuq3B7uXQpEfl6c91div-LHXm', slm: '1bBuzHOUMHtSqlUrACjl6m2yr5YupAwe-', youtube: 'OyyEvDubYkA', image: '1IlUqfW0M4dKHvOqEbwE5HntI0Su-85r4' },
  },
}

const resourceLabels = {
  en: { about: 'Course Overview', slm: 'Self-Learning Material', video: 'Play Video', audio: 'Play Podcast' },
  hi: { about: 'पाठ्यक्रम परिचय', slm: 'स्व-अध्ययन सामग्री', video: 'वीडियो चलाएँ', audio: 'पॉडकास्ट चलाएँ' },
  gu: { about: 'અભ્યાસક્રમ પરિચય', slm: 'સ્વ-અધ્યયન સામગ્રી', video: 'વિડિયો ચલાવો', audio: 'પોડકાસ્ટ ચલાવો' },
  or: { about: 'ପାଠ୍ୟକ୍ରମ ପରିଚୟ', slm: 'ସ୍ୱ-ଅଧ୍ୟୟନ ସାମଗ୍ରୀ', video: 'ଭିଡିଓ ଚଲାନ୍ତୁ', audio: 'ପଡକାଷ୍ଟ ଚଲାନ୍ତୁ' },
  as: { about: 'পাঠ্যক্ৰম পৰিচয়', slm: 'স্ব-শিক্ষণ সামগ্ৰী', video: "ভিডিঅ' চলাওক", audio: "পডকাষ্ট চলাওক" },
  te: { about: 'కోర్సు పరిచయం', slm: 'స్వీయ అభ్యాస సామగ్రి', video: 'వీడియో ప్లే చేయండి', audio: 'పాడ్‌కాస్ట్ ప్లే చేయండి' },
}

// Course overviews held only as embedded JSON in public/course-content (no
// Drive copy). Most come from the November 2026 OneDrive delivery, which added
// objectives and pre/post-test questions for the video-only courses below.
const localOnlyOverviews = new Set([
  'E04-or', 'E08-te',
  'E02-en', 'E02-hi', 'E02-gu', 'E02-or', 'E02-te',
  'E03-en', 'E03-hi', 'E03-gu', 'E03-or', 'E03-te',
  'E10-en', 'E10-hi', 'E10-gu', 'E10-or', 'E10-te',
  'E12-en', 'E12-hi', 'E12-gu', 'E12-or', 'E12-te',
  'E13-en', 'E13-hi', 'E13-gu', 'E13-or', 'E13-te',
  'E15-en', 'E15-hi', 'E15-gu', 'E15-or', 'E15-te',
  'E20-en', 'E20-hi', 'E20-gu', 'E20-or', 'E20-te',
  'E21-en', 'E21-hi', 'E21-gu', 'E21-or', 'E21-te',
  'E22-en', 'E22-hi', 'E22-gu', 'E22-or', 'E22-te',
  'E24-en', 'E24-hi', 'E24-gu', 'E24-or', 'E24-te',
  'E26-en', 'E26-hi', 'E26-gu', 'E26-or', 'E26-te',
  'M06-hi', 'M06-gu', 'M06-or', 'M06-as', 'M06-te',
  'M14-hi', 'M14-gu', 'M14-or', 'M14-as', 'M14-te',
])

export function contentForCourse(code) {
  return programmeContent[code] ?? {}
}

export function resourceLanguagesForCourse(code) {
  return [...new Set([
    ...Object.keys(programmeContent[code] ?? {}),
    ...Object.keys(youtubeOnlyVideos[code] ?? {}),
    ...Object.keys(coursePodcasts[code] ?? {}),
  ])]
}

export function resourcesForCourse(code, language) {
  const item = programmeContent[code]?.[language]
  const youtube = item?.youtube ?? youtubeOnlyVideos[code]?.[language]
  const podcast = coursePodcasts[code]?.[language]
  if (!item && !youtube && !podcast) return []
  const labels = resourceLabels[language] ?? resourceLabels.en
  const packageKey = `${code}-${language}`
  // The overview documents are embedded so objectives and assessments can be
  // rendered as native course content. Large SLMs remain on Drive for packages
  // that have not yet been locally extracted. A corrected local overview is
  // used when a supplied Drive overview is missing or mislabeled.
  const localContent = kind => (
    !item?.remoteOnly || kind === 'about'
      ? `/course-content/${code}-${language}-${kind}.json`
      : undefined
  )
  const overview = item?.about
    ? { ...driveDoc(item.about, localContent('about')), id: `${packageKey}-about`, label: labels.about, kind: 'doc', role: 'overview' }
    : localOnlyOverviews.has(packageKey)
      ? { id: `${packageKey}-about`, label: labels.about, kind: 'doc', role: 'overview', contentHref: localContent('about') }
      : null
  const resources = [
    ...(overview ? [overview] : []),
    ...(youtube
      ? [{ id: `${code}-${language}-video`, label: labels.video, kind: 'video', href: youtubeVideo(youtube), viewerHref: youtubeVideoEmbed(youtube), external: true }]
      : item?.video
        ? [{ id: `${code}-${language}-video`, label: labels.video, kind: 'video', href: driveVideo(item.video), viewerHref: driveVideoPreview(item.video), external: true }]
        : []),
    ...(item?.slm ? [{ ...driveDoc(item.slm, localContent('slm')), id: `${code}-${language}-slm`, label: labels.slm, kind: 'doc', role: 'reading' }] : []),
  ]
  // A course's own bundled copy (audioHref) takes precedence over the podcast set.
  if (item?.audioHref || podcast) resources.push({
    id: `${code}-${language}-audio`,
    label: labels.audio,
    kind: 'audio',
    href: item?.audioHref ?? podcastHref(code, language),
  })
  return resources
}

export function videoReferenceForCourse(code, language) {
  const item = programmeContent[code]?.[language]
  const youtube = item?.youtube ?? youtubeOnlyVideos[code]?.[language]
  if (youtube) return youtubeVideo(youtube)
  return item?.video ? driveVideo(item.video) : null
}

export function thumbnailForCourseLanguage(code, language) {
  const id = programmeContent[code]?.[language]?.image
  return id ? driveImage(id) : null
}
