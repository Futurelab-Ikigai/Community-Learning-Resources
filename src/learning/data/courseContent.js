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
  M05: { gu: 'aQcjRa5gLwg', as: '2UzZd-4SGgY', or: 'eLIlwFhnS5c', te: 'gnYmRGKp6Vg', hi: 'FtitS9awApc' },
  M06: { gu: 'hQrGc1iQECA', as: 'irWJtWJMMzI', or: 'kJgn1Z-pKaU', te: 'Dwm1fOIAGqE', hi: 'v5FedCjj_GA' },
  M07: { gu: 'a7voimS20j8', as: 'q1GK-phsvPo', or: 'GPT9iRglup0', te: 'j5VZXuD3BgQ', hi: 'FVVhRh6Y4pg' },
  M09: { gu: 'LC2Yk6uq0M0', as: 'PvtSmjDc2uE', or: 'Ub5rdTRlr4s', te: 'UQ4G-zRoWcY', hi: 'zi_xIku6fXw' },
  M13: { gu: 'KSEVz6B6DOA', as: 'MASG-nALoHQ', or: 'Iti7b0FSKpU', te: 'EmJMX8Pou0A', hi: 'UV8nySwsmbA' },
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
  E23: { gu: 'HUGXbDNU4Mg', or: 'fj5FeGTc3gA', te: 'a44k4uTQV7E', hi: '8KG4PsNU6A8', en: 'maFEjPeRXaU' },
  E24: { gu: 'XkCjjJJC3nc', or: 'XmJPasDDltY', te: 'jv9Jt59QIuE', hi: '-XMJtmqVk2Q', en: '88lXk6jhJ5U' },
  E25: { gu: 'YSOxLAF-VWI', or: 'hY7MA1AjqG8', te: 'SK8eM6HpwXg', hi: 'h-bxpX31b6U', en: 'YIuYXbuPOcc' },
  E26: { en: 'KcTup4EKSPU', hi: 'DszrkpHtQZA', gu: 'Ile5__88Enc', or: 'Fw657-kP6bQ', te: 'giHv4zZ27jg' },
}

// Podcasts from the shared "Podcast" Drive folder: "14 MODULES PODCAST"
// (Hindi, Gujarati, Odia and Telugu sub-folders) and "26 New podcasts" (one
// folder per elective). Kept separate from programme content because several
// courses have a podcast before their documents are delivered. The Drive IDs
// record where each episode came from; the site plays the bundled copy under
// /course-assets/podcasts, because Drive refuses to stream into a page's
// <audio> player.
//
// Gaps in the delivery: M13 has no podcast, and M08 is covered only by the
// Hindi "PAI+LSDG" episode it shares with M07. E17's files arrived with
// truncated names (TRANSP~1.M4A …); their languages were identified from the
// spoken audio.
export const coursePodcasts = {
  M01: { hi: '1KhPwx7COOKA67jPoFXjPr_mWVJXOgA4T', gu: '10kZ7bXpJf69d3zfvQLVK9jcpx7KG_3AT', or: '1UEBTgQ0ymyWqirQuaDxZqr_l5I2wAgXi', te: '1FTp9U-pKvpTOMICI3ed4RZO4hU-ssZqb' },
  M02: { hi: '1Po3K55sywJBuQpKCbI7vyCtT96eD8TRo', gu: '1lXzCZCfLteKJf6rpir9JswrAq6iFywyh', or: '1ZjQaJbTp6Mgmz0063DL2920vaRWuVj-s', te: '1xAqmaDl8gZWoP0NQ4WAIMQ3tW6GBeVAk' },
  M03: { hi: '1jBfD08w2jSiHAuqyhSwRpk_A_cRxsaaV', gu: '12azzpt3g5RodUboqJs-Uexx8LCrmQ8iA', or: '1SNMzJwEYtJhA44DNJCjIT_Tty5AuNJ9u', te: '1Rt7EfJxwRRhzewhPWEiYXuCwA-9hrMg4' },
  M04: { hi: '1PtuJMivYeItP4Yft8NcJBY7xpzYfm-7J', gu: '1Z_zw1wbe89DSHN_fs6YzTZBXJmg_1UXi', or: '1SnAIRFn2q6tUnK_6261j8zq1vj1IVpF1', te: '1Q17DS7AcqIGFwlYkal1SUF09qwwuT81H' },
  M05: { hi: '1ImhSg4QDVnNux9CmxBtg3rWSLJrn6EMj', gu: '1aTuHr1-RZ1VJVlT0M5JernFIIyBCqYVd', or: '1E73rBH0oCWEKcY9QvWGxs8YZFRJxjuFN', te: '1xWjRD9jo8L3MPfsbG_FpoK8CuawtTswO' },
  M06: { hi: '10zZuNEUoNGkEHKT8uoxs8_kdg-c-X5u5', gu: '1qKjCutENCCaSHNYTGMDJhmokVzXvnsED', or: '1XpW09TCtz6vDqGUvQpcSFkvgtrL1ayHx', te: '13qIrsdlycJIAF4FDK3PexiuLd_fT4QxL' },
  M07: { hi: '1Azubr4w1WSHjAwFcOfh50-SeVp4WLSeE', gu: '1GQCm9-y8WjYPPe2qv2DrhlSW9GYVYnSf', or: '1-SO0LX-StAXbcMJubsJJznULVB9YyqR8', te: '1Axv64s_74xfyq1-8ocfzdc9E1blYsC20' },
  M08: { hi: '1Azubr4w1WSHjAwFcOfh50-SeVp4WLSeE' },
  M09: { hi: '1qGEI7pAmtLA3rst5o0_9XM46rXiWYe7H', gu: '1TvxQ6vZV8pAHwTrmnWSt01MPREYO8iRL', or: '1fD3MQ9NZviOAwpr0Hbcdd_pntVxHft8Z', te: '1xjCfhbeeDgXss3MlPqEAlFD_kvrwWiUn' },
  M10: { hi: '1yATzIbD68MWJalGzBtZ80sGtdNDDBoeB', gu: '1us1aSraBSZcDtpU1I730V63ghWZ5JkQ3', or: '1eR9Eqc3HTg7A376HGgujFB5NkkEnnWsw', te: '16j2uuAgGo63VzBoeclJyvX5Xu3lyhzor' },
  M11: { hi: '1YM7UK44Qd7AyLmyEdP0ln0D1RPAyiHAj', gu: '1b0i6kg0C5unKBEdWzv2MBCuS0O6j68ck', or: '1ykFAleDK2qrPO3DAKQNgsTTBmw5HGvqo', te: '1jUPfRnIhA3gE9yiohCkeOo9KrPc9T42R' },
  M12: { hi: '1c1yN4qqcNj_yOjEPJxQM7yh4MAEO_fOc', gu: '1eBrGz8yF2R8_sKP4Sgcnibc-nCQf0Znn', or: '1Jp7-OnKI7BlQTx6CNlTl80SdXR489MrW', te: '1l5XSoPWqMxYpVHOu7hbMI97lDH8Ka_rI' },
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
  E14: { en: '140a9c8mwmpw4mk6MVZQZ7V9D5UJgUoBQ', hi: '1oLA0xKv06_H9ZfynSWxqBtX-X5ij15wo', gu: '1m3Ofci9mvIZoHX-aQTEXFQxBQPcDQvgh', or: '1OUIN-GgzARJIIu5QXAdqPFRJqP0Ag6ue', te: '1Gk7EVDn7sCyI4mnjRiJqldvOcIobqi1m' },
  E15: { en: '10nmd4OjvQoeK_4mcmBS8x1T6vGYzpGcf', hi: '1uSDm_zLcOylmDQKG-nEeAbUvcTBSA7EI', gu: '12LN0cOIHkFP5sne2KEuGhi0m2DfSw1Ai', or: '1HeOYRDij5pz7FPxLiYSfC4Sz2ADeVcFw', te: '1GcZyqu1Lh2MW16m8zxxL7e7jv68jqfpl' },
  E16: { en: '1bFdWcEAMnuYL8R9u2Kp_Ajd-VSO0MjO3', hi: '1kINu7Yoei4UpBz4aEQUCkAh10ZOb7sXU', gu: '1P7vjATLWWJpt0Yn5dpbD5NlWZgnuYj_r', or: '1IsTvxjqsf3oD2JohuKQNhqNIF396GHbi', te: '1cXJMgyfm1m77JFa3DVTuKS1cQtAyyJOe' },
  E17: { en: '1omUO-yyqTZzLC4i78c7BxiVMchp05wSR', hi: '1AMmH2J2O77fTXJR5Z7aDE1wbIPXPf2xl', gu: '1CTHflsKouaPF1Tg23awmxGWbCHRW4LzS', or: '1CXDnNacyJITuNWNKPtK1GqqeznoXvuLH', te: '1ZrIc9XjxZB9ffRnJhB2IYCKFk3-IpMBe' },
  E18: { en: '1h0yS2ObNWG4tT9WNiXU0xYDiDzkQWxAy', hi: '1NFrCwuA4DzP8jfa4X3KmcwZ_P-4R5VDo', gu: '16EwTGfpO12IE10ARB4HKd_EGggfPYmqq', or: '104Zi5_hbVWYps5xPgYOkiIFCXGizcs1e', te: '18QsfNtqZAM2CklPbkovmAu1GyqBTHtAu' },
  E19: { en: '1KLs-3COUdIMEe32KO2RfbaTtmdxqDRSr', hi: '1k1g--1KZAST-DQ2FZ8_XzO8O5m0Lm7dw', gu: '1uCO3jM3q2oSpeNmHdScjlxP98LuLk9xK', or: '1KhGMQU78Rxhx7IN0xOxi_M97F6ol-Alg', te: '1QBPPkhsDJGYCY_Q71UyM-aq7hKXYh6w4' },
  E20: { en: '1m7LjleN7Eoh0WjCC3k5HNr9FsOecBBYG', hi: '18A7_7gEBDVzDz6hZSzeYPHtFpAFYrnoi', gu: '1hmPHg3J76CDnUAjO1WQYGVKciUS6q2rT', or: '1UGRDN3TrxUpUcV9o6Y3pKA77mc5se7_8', te: '1LwwD-9ZMYmMpfC9vCdPce4OmDD2vR9kF' },
  E21: { en: '182Mw45I34XyKaAFGiuC0JJr1gxSlpNaI', hi: '17AmSdbkmSFyj7tHTrxZoUuapTe_j7YEq', gu: '162JpKkQg3o9H_c_C96scUgZWRbNlh5_x', or: '1FGPNiH8Eot4cHf18c9k6zKg8llvQKfo9', te: '1ZQL304QFmCU07JAqHD2a7_Bobch1Xw2R' },
  E22: { en: '1BZM3AdpoEH0zhTv6oOxm-ksBgdZT3tSo', hi: '1TDpbN-yr73OP_y455cAk0LeKcq-cvo0X', gu: '15EeIukG_hHLYl7U-3FnfUswLj3xrUU8I', or: '1V2qqNHDOIqyKwodCk1cT8LRRKDvptBnx', te: '1VXI3ZFtEl1g1HHs5msER4MDnUUowpF9a' },
  E23: { en: '15pdICq6BMQVAZnPifwD3A4leOvNNGBUC', hi: '1KePLUvW-BeXohhV40U9tbiRRIovecjVL', gu: '1d9KHGiW8ybaGZkHUayPcCqTWkkV1gBCV', or: '1pIGFEoFc5Y7FfsOmal_7klzBMjzKMvL1', te: '12bxjU4_WaG0qfz5C-FAKbhZ2EGQcrGrN' },
  E24: { en: '1LwzmXZl0oIyAhYZnb9NL2XTgCz3iysta', hi: '1IzXli4Qhq8wlC-qZdfbtSvvrWd8iQxhc', gu: '1NM8xOU8tTLlZTif5zcHYsLW2B4J9HNG2', or: '1sW7MlXKepv1AnYoD9WnCGq5lJ-s332eZ', te: '1dE1VlU7MVA-mIsMYvsHP6xjsboNonusA' },
  E25: { en: '1t3qylBxIUEYd6N5t9FyTsHu-xQ1Wt8uT', hi: '1ZEm541huy4ShjHJEwCWJYuZtqDdZKeTg', gu: '1kDZtDeznZ0P4h30Trv9aodCcqL5998OR', or: '1RvBKdeh5z_SfQ4NhCB0H27NQxKR3oFaD', te: '1Wg2R5POgMw-mhfPMgGyfFs7ogRcaWM2e' },
  E26: { en: '1fB9_xkD_Je_5hV44maZwnM4UM-z7jEgD', hi: '1W7-89lUZiDf-Hk_ntGCTiXqXx4FBOvyD', gu: '1cwIXb8tJBqI20Tdv6hWzu_SXdK3gjEi0', or: '1WXmJl3N20IcRr2G8nYvYPMTCpZAbzv2_', te: '1bctWApb4E0UdsFGS4RUThdaCxOzEfkGw' },
}

// Bundled podcast files are named after the first course and language that
// use each Drive file, so a shared episode (M07/M08 Hindi) is stored once.
const podcastFileKeys = {}
for (const [code, languages] of Object.entries(coursePodcasts)) {
  for (const [language, id] of Object.entries(languages)) podcastFileKeys[id] ??= `${code}-${language}`
}

export function podcastHref(code, language) {
  const id = coursePodcasts[code]?.[language]
  return id ? `/course-assets/podcasts/${podcastFileKeys[id]}.m4a` : null
}

export const programmeContent = {
  M01: {
    hi: { about: '1hAKx-L3lKjujZXYVTfyoEvi9l6f1f_yj', slm: '11NZLKH3znrd25xVRbL2m1sI_GCqXJIpm', video: '1VBGPjdKZZiYUeFK6LY1FZIFGhuO-Gezn', youtube: 'UiliT1_l_GQ', remoteOnly: true },
    gu: { about: '1Xze7u1PXDDnd8mShaylPzuRUvRie9tnn', slm: '1owrjuUTgElSdjzAMlXbAZkbfS1R7GV_T', video: '1FeNUPosTk6u5VtGrrHSrxRnKuIkmubiu', youtube: 'hSr0-MByWIw', remoteOnly: true },
    as: { about: '1W5vsvDHgq3OBFcROE0M4ELEoHNCUhBZT', slm: '1L3x19JXnfbwhfeQdcu8Mxu0cF5RrKqlc', video: '1u6UgLEd645r7YP61BkcxD36_b4s8Cn81', youtube: '-Vt1Y-PTFZ4', remoteOnly: true },
    or: { about: '1TpnKVSfn77n6mV6EGaZhTHczATAlEgc2', slm: '1iEa_X5qLWQ2ZdzM1bYG9GbAN2UdGvJyt', video: '1ewap96a8PpQKTMN1XVJCdllan12vMD-W', youtube: 'CRUQzxC0eQ4', remoteOnly: true },
    te: { about: '1FKc57E85XER9mVAJC26P66DRAw6iLTAl', slm: '1pD0bRnITyz9eZqPxe0J_5-eoRWeQ_3m_', video: '1Bss2n3uwLvvLFlTNbGrpsmguYQXFYWar', youtube: 'GKBOqacSbpk', remoteOnly: true },
  },
  M02: {
    hi: { about: '1ZZmga_pSx_U6UAAS912YGf_wruFpDFnm', slm: '1GSN0JMQM6CDQou-v20XXk9wUeAOIahml', youtube: 'DQJuKTcFsDM', audioHref: '/course-assets/gpdp/hindi/gpdp-podcast.m4a' },
    gu: { about: '1cH3tIe_JOECpln1F5dEERm23TvHO7h0g', slm: '17A-3eqsOMdBuS6dztAE24KM-veXURovw', youtube: '5deswHntAc8' },
    as: { about: '1e216QhDI4rNM5vEzhF7Is940V59BTfTx', slm: '1MnHMVmoPLAVkIQS0LWfXi2p4WwTZTs5u', youtube: 'fLeQ784PjwE' },
    or: { about: '12tD4mpK8EIc7hb_kn6Vr1UHydAmT9Xk2', slm: '1HxZsyHCx1NYBUjLmW9bDNYVCjBxTBAfb', video: '1Y-mi-0xBRMOcyexK-FYVrzFMlU40ErXt', youtube: 'C9PoWN7txG0' },
    te: { about: '1bAEL8W4mntidTrMytS9QvebqQNaDg06W', slm: '1ivjPIOIk_22XIylxqGZ5j_nYu1gVkTW4', video: '1Emlv5sy4RrL2u_WbpAKetqH45Su2XB6x', youtube: 'bP-e6Slj84c' },
  },
  M03: {
    te: { about: '1K-Z6ROA555A8ssM_J0GgmV8f3zhz6kAM', slm: '171uzlBR2FOMjWgJAF3U-59XZIoDZFQYb', video: '1hkWT2RAYAc4PtTS8VzQqKcfGIwwY_BWC', youtube: '3DCidQN_-Kw' },
    or: { about: '1ERBBpTamvM9gFyasp4kRcMb151gOa-bf', slm: '1cf9R0hbmnmr-OUQ8oCs7QALJpByivLhf', video: '17usgBGWBo1gNGJYtvJhG7f0YScRKcxx9', youtube: 'KttQXYvxe30' },
    gu: { about: '17-PjmwmldJTSSD1a3HJmOlKpdaHb4HAR', slm: '16NovtvGAVbSVqXwHyO28dGT1ZbXR7DcY', video: '19_APvoBOn1fSn8RI5slG5cRIq9Gv5KM_', youtube: 'NSfLTXz1suY' },
    hi: { about: '10C5-X5m4kg-lKEAisCPAh7f-4WDxSyZf', slm: '1brlc6Lv-hhgnAlj5TSC9ulw97T-Gg7qq', video: '17R3oeCQEZi3b3PYfO5xZ7yLGqLIDHIV2', youtube: '-eX55PmIkL0' },
    as: { about: '11nTMnTn4_G1fLyB4kdRDwUpQEPgSSuqg', slm: '12w3qH3WreEeXQ5A_I_vIdGCiUR4NCcWn', video: '1uoMYOhFEPKBu8YY0EFrVDC7HyuEQUsk2', youtube: 'G3qdIdb8bI0' },
  },
  M04: {
    hi: { about: '1gbmf3Ea-chr50r-8a1rydnjb3kU68QjJ', slm: '1UD6H7j65opq7uchDuhs0jphonSz1GAq3', image: '11t7hjwjAWQiBNPRjg12PyrJXMh7_RrF1', remoteOnly: true },
    gu: { about: '12HiT3oIdeYSQ-D3q-a4pOgUnre_9HUBq', slm: '1bCZ2jfi59IXcbKdg7I0lp61HlfOdG_Ls', youtube: 'Fr2KUpK6dGE', video: '1JD3rA6XuyHztVuC4RyiBT9GKX4KrG_pr', image: '1uTrKkuworaeOhrvtOSAlj3z1sRwPifE4', remoteOnly: true },
    as: { about: '1LKTfkZTPo4NfV-CbdtussHvh9D_E-8rc', slm: '1noylmO3Ob171X8YosISELi5O6trbFT9y', youtube: 's6WOn7HVoQQ', video: '1xrO8WNavTuX_RKJL1y0GIJ43RIWf5rpT', image: '1V6DiOxibkOjvRKSDX8Vr0O28op1AFaTR', remoteOnly: true },
    or: { about: '1G4DRaw9XgeBNHn-Oz36THkrCZX7iChn-', slm: '1YSUdC8C8rRPwtj9NgWbBVvezJblJDXgP', youtube: 'JT_jOrNYvWE', video: '1SXxE23aIAuFuwHL3iMwkWOn3dGTG-Cxh', image: '1-DQuNU3zRaQMOyyrf_kG-gEj6JkdIq9k', remoteOnly: true },
    te: { about: '1aXqfW9rozrHQx05pJjKO3QelenBg0RBq', slm: '1F743tEXcdVlV8zmZx_bGFTF7Za4_tx3M', youtube: 'q9PymbPI0V8', video: '1p4V2yJ-cgxpR2FrrcuwLpqQE-vmnCPXm', image: '1VTDWkcMl7SXV3GV9T4HJAXPi4l47_ZYw', remoteOnly: true },
  },
  M08: {
    en: { about: '1f6Yvkoe0BvgNjJngVLK2TCxmIAu348Yj', slm: '1ektj_Oofk2zqqPbedmU5DbXL-b0C-Cf1' },
    te: { about: '1t6Mh3JijWUuEqrMkXZLwQ0YODNs0GyON', slm: '1V3Zbso-l_fgnmCvFgeTzD50e368zGhXh', video: '1AKTbRB28flEl2VahnDjIWUyNZDkKcANq', youtube: 'dfGqNGXlJns' },
    as: { about: '1_-QD609ldyZBg3tG9Ya36bxHSqrujnbK', slm: '1MGCuTK9z5s0hZyzcGeav9adzm0zNO-Gz', video: '1zIx46gDiR-qvqYEruMFoO7XTFPeIpumc', youtube: 'YhDEtjFsKHQ' },
    hi: { about: '1kso-1cG8v5VDic5EXcl0hW9NeUv80pBu', slm: '12e-Uz86qwAnkPaoAglOypJCod9rXwt8r', video: '139lnE2V5IyT6yUo38lIMQW5LFsWVFDhN', youtube: '7dZrEmbWd3A' },
    gu: { about: '1MqEzvQ0IWT8MGE5RqckgDxpDDs_cC1ht', slm: '1ftf1QGCj4yjsGbazUqvAtQwndu1Ptu-M', video: '1qj2PUfOcXO17FNvqsYdYq7YweKi9qxrD', youtube: 'wayF-BlNbcI' },
    or: { about: '1q14qIWa1J3sdrzakfY9CQ4fSAyUF_Yar', slm: '1xeSZFsRuqpLw6gxC9fNyHCk-bKwVa7pW', video: '15k92ogwj7-huBoTOcEgOGXYCqWcQXel3', youtube: '2CSBOvTdeI4' },
  },
  M10: {
    te: { about: '1Jxcc_z2XMnYZuH-ua0Qd_aKlKG7GW6Z6', slm: '1Gvn5v11aRG1ucWWt5c_mYBisGAws5T4N', video: '1H-NGtfCTo_7chkZQcp_SibJJFO5tKy-2', youtube: 'uRomyr19S7M' },
    or: { about: '1S7LfP2MnVE3JmLFFKrMXqJzRyKI1awAV', slm: '1YX8PTOei206NulDfBo20L7GXpjlGmbJA', video: '1KAxGJ5iHd39f5uWL2dmOy8JbTy-mwHHf', youtube: 'xtKotkQxOqw' },
    hi: { about: '1ycZ-soqNw7jnZzBQJhyaHSUFiRhwX1bF', slm: '1Qd1UHVfQkeQOWxJdZxuHBJ2leUf5R6WN', video: '1JzO8RjoaxMTjoUfjl0wm2GwrNcqlbThm', youtube: 'sIYFwTe-l4Y' },
    gu: { about: '1mbvqC0uIeG70SL2u2UIlo0dIHgV9d0Gh', slm: '1xYcLzwVWZHAXEwjj00wGxN5mpEm8hmbJ', video: '1mcO_UxghMUkvLABXS1zOyJTHD3zUY__P', youtube: 'ar1yvfD8BdU' },
    as: { about: '1zyk65r3EBEMpF4aJnaQHmgKzb9Xgwkte', slm: '12FJDNpG3_KOGznXZ7B6yfXIUtRZ15LcC', video: '1uNQugplVlj9X8izm1cJLJnN6t7lYU-QF', youtube: 'iinJSMhU570' },
  },
  M11: {
    te: { about: '1N4Ku0FNN9VXC3-AG1K_2DcIugSQZ_mHr', slm: '18bvgEnswdosuOr0tGfPu8eLtAS20-6eZ', video: '1VIL3s-CNdMPN4M9KqZ8t_wTHA23WlQVG', youtube: 'KRlQ2gznboM' },
    as: { about: '1bKfQ6iAFmITw90nMEMljl1TZD9bTbLc_', slm: '1pDEwDbLVVw1OQUU96UumF68g3gCjY57b', video: '1T7iXqU68uwjYSZmpFz85USBi-3hA5Vcg', youtube: 'Jc4ovPpr-Iw' },
    or: { about: '1k8pUhbo8svn9wfYkMd78THlxb_C7IGmQ', slm: '1B4Y56JdvZyRLRmVdLW7slA8phu43YDbp', video: '1rTEX1wddD1g4DBXHNNi1KNBPn5S9tSom', youtube: 'bFkAWY1DG-U' },
    hi: { about: '1LKuNZYu6ZG8UAVEtwrJUvz9JMMQHrOlZ', slm: '1k8jt8W_L4BuVtR_kZct5WuCrC5S_QmbK', video: '1RgXbtWMnDd8Ugj7OH4BsnbB5PvZvedto', youtube: 'LiDnQwbE2ZU' },
    gu: { about: '1qFyqY4n_mghLaAV8zGwEQxbiT83OoNYA', slm: '1Gc8KGnoewK2pQP3Qht8l784vDpC8jFcg', video: '1e6uHuobHvNVNnXuxufXFt-EeHpt850R8', youtube: 'QXEidUdaew4' },
  },
  M12: {
    hi: { about: '1pdLG3oeEpT2Lmw3eCgEH68HfiGakyJhM', slm: '1WgOusc_gYqS7GJHOtWNl65fs94N2LFdP', remoteOnly: true },
    gu: { about: '1RWTjJmRS0YVGv3Xfqq4lD8N6SRyYivXV', slm: '1GUSOqEIu0MOtkCSaZ4IWrb6R4oTFVSiR', youtube: 'bRqzkzoZL-Q', video: '1405exzfg9dexUP1sEFNfv0W8PeEhS6jW', remoteOnly: true },
    as: { about: '1AxEQoOlIW7Q9BXjqAKCXryAXjNiMgXcT', slm: '1F63lWRrBH0Mg1I5SZ-KD_EDfWit771GL', youtube: 'bn6ijhuLk9s', video: '1fjHyxj1AagiYZHAPhEUxiw_TkHXVFhv5', remoteOnly: true },
    or: { about: '1kcdNgXpd3WGh6d9YZ8lv4L_jnDIRTzQI', slm: '19MbTkjNA7V869-g_a1_lRIIOy1rSFw7v', youtube: 'UFsYrfpoO0U', video: '1JixHw-CvRSqOSpDcJgI2chzO62dRBi5X', remoteOnly: true },
    te: { about: '13Yj0ztjaVoSGd9xK7s3Vr1cHknxJ1UH3', slm: '1pJm4Sk7X6Hu8fB-qdLqzafDcS-yMaawL', youtube: 'cre6jNFosoM', video: '1oDMZNQ8w2haINZqDitCZjazo8U-dItoD', remoteOnly: true },
  },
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
  E14: {
    en: { about: '1B-HEhe8rJgmqmFZP71xEbK5tHrc4n6uA', slm: '1JcPOhH3_vgMH0GbQAErZ3lFmJ-rOzbHj', youtube: 'dZnmsa_ZcvA', image: '1mwJiljEd6emCHKKcfe_q971QGyX_EY4q' },
    hi: { about: '1v1AVsgENq-B2eQfEwR8WolKOWircCDBx', slm: '1zav7zjTwXBRhFq5F1qds4x2kVvYu0tp_', youtube: 'jX4uJ_KvXNE', image: '1uPnNLQsHdvCaJmlScoTXH2L9OCA5ng_R' },
    gu: { about: '1yvIo9vT7cAMr3Gc5E2Ja5G7oFgBhgsUa', slm: '12GMIi0vO6_9xoU1f9kigbAxMAO12S6oN', youtube: '4PuKIh45XuE', image: '1IVNURXJxdMI85hjh9Dlp-0q7dEOzq-71' },
    or: { about: '1qH9tznXBSwwMSuhcmFc-bJJudI-fMIxg', slm: '1DyVFBP_8xDX5-7Ny-CRQOE6WNeylJLln', youtube: 'GayHVviVBNc', image: '18G8Jh_YRAFFtqo8RCwRSXGQBBeg2RQta' },
    te: { about: '1h08UWTo76PQ7oLLVrxxdv_ab0azyEI_u', slm: '1Fz3gq1e6yfpqwHhPfIZvSyHRD-6CnM05', youtube: 'd4ZSnhJNPTU', image: '1hrk99CGz3PxWfIJTOmQYKOuLHik_n9mJ' },
  },
  E16: {
    en: { about: '1VN6RpE0gqVqG6zGYpDxDKH4YIEYikyTj', slm: '12Kc5JqYm6Cy1Nu_vMfMegbzYZevpqAfC', video: '1IS6Ug4aHVB9qat2vBaBiShcMXCFmB51j', youtube: '2x0ATI631hI', image: '1zUnSJjzBNHcxYnLiqQqhEwYP0_8LDlSB' },
    hi: { about: '16D_43oZfGCZNf3gnxaIWgZPVBawX2u7a', slm: '1amHC8QDT2aE0tymvuLlK8rq4939KsvzP', video: '16Ra-0sUC_WDsMHNGki4iSKHMLY2pgg-Z', youtube: 't2L-dDDE1cQ', image: '1Xoq0c1giyiv4bOl05yvDJCfY2pZdh3sI' },
    gu: { about: '1AzQEOb11rfCOTAB5J1MhREtfLN3iS_Gk', slm: '1uPcpm2iSuu9_qf4AuAOVw-eScR_uShcu', video: '1BQqwz5eC6OtdYCqdPC2nFjf16AZOV82R', youtube: '1HQI8FW81Mg', image: '1gmflwggl2VRSSaOOjTyO12uFoADUGURo' },
    or: { about: '1enk2207MMCiNqUfdSKB7X-qSF-G63pqj', slm: '1tH0GWK5Nm3OAqCK_UEVNF1-psbqtAKRc', video: '1tmMT6jy2W2OgEf4C6Y9sINoZTCTBzr-n', youtube: 'fJ7ZwZ3JiW0', image: '1BCLAsXqpzQU7WVvzc39yMjC6P22HF8Aa' },
    te: { about: '1rfQ_3RQ0bmGbh8hC3qL965EJFvQtMTWn', slm: '1bm3W6w9IhHYrj2CEa_rz8YSGbemH-XgP', video: '1SEsh2YWunDnq5IzPXQ_KEhqiND9KGS79', youtube: 'qPgQFOrJKcs', image: '1KCz8q9ecIAF5IpoMLJcoNZ449OYYRKk7' },
  },
  E17: {
    en: { about: '1rofd9wOBimcj1FstlWSIXWmpfbDEoV2_', slm: '1o1BHddlgTdg09gwipG4-Go2vpUeAfUMP', youtube: '8KMt59OyPRI', video: '19FtqlJAo6sAjcG3bHmKoPKZyNP0AY2a9', image: '1sowpvmp_UH4bd1Z5Pn2X2eAyYEVUE1b_' },
    hi: { about: '1XBAmD042YkWs4unKOjjp7Kvs1hK7Bg_D', slm: '1HaGJqLKM8WQTPXGJNfbAwUTAGluzI86l', video: '1c-v1h1RwcWRFEK1kDKttDk4-TZaLvSSf', youtube: 'bIB9GncLSUk', image: '1EJxVKnOMrassBdArOZMsllzsL9gd72Tr' },
    gu: { about: '1LwSb8WYFPkujNT_IbbkNOTEZMiYhILjp', slm: '10it1FmRPDzvCDpPuBGaNkKvlx6gQMuiL', video: '1Q1dteBbHEI5HB9-IZhKVPH-oL0p5YUYA', youtube: 'vARoxSUZrS8', image: '12dNrjoIZlokx1mEDIbX2G_QAb6D-pSqu' },
    or: { about: '1ZmG2BQIZNhZwFYoo9awEklZfAABIvaXy', slm: '1VW7oat5Ebp_CObbpoJ-eNFvn2KqGnBAh', video: '18388UtDS8q5cV9nWB-zmT_0JpfyU0Gpp', youtube: 'QDRng-0g6AE', image: '1i9u02Nz2Lahm7UamNeZzKvbSJ4GQ31Dy' },
    te: { about: '1azWfWSV7ZwkGFehXp-kbIjJN0T2ZtJnJ', slm: '1kQjz5gqxtk4oG_pLpeH80ZD8eESTSixW', video: '1t8LpSNeSheFpoXAZXW9qjEl3BtmQMzgQ', youtube: '6JcKHiBRtQQ', image: '1xZmFEyMs2hSO_COXeJvvhYQxwxt5w5gX' },
  },
  E18: {
    en: { about: '1KXodLpxZLPAcrk8olzH6BpmxDInI-cup', slm: '1c4c1KrKgQ9a5mHXK6ut6k57nwlnMqmh6', youtube: 'uEwOmuwUWqg', image: '1jJ2LTwTnb1ov9NJ2aTrJTT0QVoPA-W7w' },
    hi: { about: '1Leinf7y1GasyU3V8V3oLRuzXcueUkuSV', slm: '1he6NN67Ywpx6EFRHgjmyW2lSNFbEpCmi', youtube: 'jKID5-6ZOv8', image: '1hdaWu1iRU5qCQ7MJkqWen2I8LGMB5L_K' },
    gu: { slm: '1-P3c0PGDUDnwjpqJbRkAUbYbeypkOzm6', youtube: '3rl9yapunFQ', image: '10LqVL7yTRm3TUTfe0AcZRk80fgN4ez2l' },
    or: { about: '1GlxB5uLEqpO4L_Y_DZ-LjcIK6aUoBo3s', slm: '14bfsay1eNBhD6Cry797ebfxRLz9r205J', youtube: 'N5embFqLR9w', image: '14fn6Aj17AzurhZ1pMcJ-XWvQMFVv5f7u' },
    te: { about: '1QFlOlbII-QlEvNTgftdnfR4Mb9nCePW_', slm: '1txDRxKSNTT4bA-dEo_lyYTO3knQolIcA', youtube: '-lfc7hd_VBQ', image: '1F1rNCLNNY_poR5LpshrHiub3NROCgFgo' },
  },
  E19: {
    en: { about: '16XCa2zu47mGaXP_Gu8Fl-GWWWf6_FuXm', slm: '1D8tSFZPz9msnv7S0-NKDLDVNzz0GQ1qf', video: '1-LAL4Ddq1R3YKdpj3pXwo0jq9nsdH3XP', youtube: 'xDjAyTFosbc', image: '1vu7e1Ia0ORsf0btNHhNRC4jk18q4DeL-' },
    hi: { about: '1SlwzJR6wACESVD6m5uR2KP3Cmdu7Tysw', slm: '1Po3hQOyhxnlqHGVyYiyRWnfZvGKVEiyM', video: '15UfCLuWEmyZv2eC12gczTO5-SKQ-PsPg', youtube: 'uMOPBkK1Ol8', image: '165VeZDjVwpucCpDbnmQaSWQSEeTEx_Zb' },
    gu: { about: '12yvmKOBuVjUGt-rKmZHpBiIyn1YFKerD', slm: '1L_hVmtf9fMnXx5oaVm5tezLFbyiHuAh1', video: '1iT_dOO1GZo6nWOYmYsmRVigQOzto3IOD', youtube: 'V_kYeKyPyf8', image: '1IZwCCEE-VqX3ZpBp4jxZ8_iJxG_CVqLn' },
    or: { about: '13A5ZpaTvyGP5MSgUE4NHBcuofAWWUl02', slm: '1ytrVSuANoMBHI1MzpuZT_I4xhQSjF8Fx', video: '1IOip9uU1f4X1p2TyubyqHzz-EcykdStD', youtube: 'dU16b0TYTSI', image: '1o807Oz846BO8BlSUNIAjOC88AJFGNNjX' },
    te: { about: '1W1yBxBo03DopDH-QODI8YJIAZ6iwEbIB', slm: '1SwuntCDLa6gbQGbZ_iBBw6GXb_RBaEpu', video: '1fvrxBrPop6Z_1olSx9YPrc-DHgdrM3P0', youtube: 'RurX2Aq1fCU', image: '1ka8qNA5_u07m95Xm_oTOeSYwFsKiZBSj' },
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
  'E04-or', 'E08-te', 'E18-gu', 'M02-en',
  'E02-en', 'E02-hi', 'E02-gu', 'E02-or', 'E02-te',
  'E03-en', 'E03-hi', 'E03-gu', 'E03-or', 'E03-te',
  'E10-en', 'E10-hi', 'E10-gu', 'E10-or', 'E10-te',
  'E12-en', 'E12-hi', 'E12-gu', 'E12-or', 'E12-te',
  'E13-en', 'E13-hi', 'E13-gu', 'E13-or', 'E13-te',
  'E15-en', 'E15-hi', 'E15-gu', 'E15-or', 'E15-te',
  'E20-en', 'E20-hi', 'E20-gu', 'E20-or', 'E20-te',
  'E21-en', 'E21-hi', 'E21-gu', 'E21-or', 'E21-te',
  'E22-en', 'E22-hi', 'E22-gu', 'E22-or', 'E22-te',
  'E23-en', 'E23-hi', 'E23-gu', 'E23-or', 'E23-te',
  'E24-en', 'E24-hi', 'E24-gu', 'E24-or', 'E24-te',
  'E25-en', 'E25-hi', 'E25-gu', 'E25-or', 'E25-te',
  'E26-en', 'E26-hi', 'E26-gu', 'E26-or', 'E26-te',
  'M05-hi', 'M05-gu', 'M05-or', 'M05-as', 'M05-te',
  'M06-hi', 'M06-gu', 'M06-or', 'M06-as', 'M06-te',
  'M07-hi', 'M07-gu', 'M07-or', 'M07-as', 'M07-te',
  'M09-hi', 'M09-gu', 'M09-or', 'M09-as', 'M09-te',
  'M13-hi', 'M13-gu', 'M13-or', 'M13-as', 'M13-te',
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
