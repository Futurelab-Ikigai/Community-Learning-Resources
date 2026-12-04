// Course catalog: 8 foundation + 13 elective courses with search,
// category and functional-area filters, grid/list views (FL LearnEasy style).

import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, Grid3X3, List, Clock, BookOpen, CheckCircle, Play, Target } from 'lucide-react'
import { useLearner } from '../context/LearnerContext'
import { courses, mandatoryCourses, electiveCourses } from '../data/courses'
import { competencyByCode } from '../data/competencies'
import { getTranslated, getUIText, translateText } from '../lib/i18n'
import { Badge, ProgressBar, accentClass } from '../components/ui'

const categoryFilters = ['All', 'Mandatory', 'Elective']
const featuredCourseOrder = ['F01', 'F02', 'F03', 'F04', 'F05']
const featuredCourseRank = new Map(featuredCourseOrder.map((code, index) => [code, index]))

export default function Courses() {
  const { language, courseStatus, coursePercent } = useLearner()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [area, setArea] = useState('All')
  const [viewMode, setViewMode] = useState('grid')

  const areas = useMemo(() => ['All', ...new Set(courses.map(c => c.functionalArea))], [])

  const filtered = courses
    .filter(c => {
      const title = getTranslated(c, 'title', language)
      const matchSearch = !search ||
        title.toLowerCase().includes(search.toLowerCase()) ||
        c.title_en.toLowerCase().includes(search.toLowerCase()) ||
        c.functionalArea.toLowerCase().includes(search.toLowerCase())
      const matchCat = category === 'All' || c.category === category.toLowerCase()
      const matchArea = area === 'All' || c.functionalArea === area
      return matchSearch && matchCat && matchArea
    })
    .sort((a, b) => {
      const aRank = featuredCourseRank.get(a.code)
      const bRank = featuredCourseRank.get(b.code)
      if (aRank !== undefined || bRank !== undefined) {
        return (aRank ?? featuredCourseOrder.length) - (bRank ?? featuredCourseOrder.length)
      }
      return a.displayOrder - b.displayOrder
    })

  const statusOf = id => courseStatus(id)

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-foreground tracking-[-0.03em]">{getUIText('courses', language)}</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {filtered.length} {translateText('of', language)} {courses.length} {translateText('courses', language)} · {mandatoryCourses.length} {getUIText('mandatory', language)} + {electiveCourses.length} {getUIText('elective', language)}
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          {['grid', 'list'].map(m => (
            <button
              key={m}
              onClick={() => setViewMode(m)}
              className={`p-2 rounded-full transition-colors ${viewMode === m ? 'bg-primary text-primary-foreground shadow-sm' : 'bg-muted text-muted-foreground hover:text-foreground'}`}
            >
              {m === 'grid' ? <Grid3X3 size={15} /> : <List size={15} />}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-2.5">
        <div className="relative flex-1 min-w-48">
          <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder={translateText('Search courses...', language)}
            className="w-full h-11 pl-10 pr-4 rounded-full border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-[#F0D679] focus:border-foreground/30 transition-all"
          />
        </div>
        <select value={area} onChange={e => setArea(e.target.value)} className="h-11 px-4 rounded-full border border-border bg-card text-sm focus:outline-none cursor-pointer max-w-56">
          {areas.map(a => <option key={a} value={a}>{translateText(a, language)}</option>)}
        </select>
      </div>

      <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-hide">
        {categoryFilters.map(cat => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`shrink-0 px-3.5 py-1.5 rounded-full text-sm font-semibold transition-colors ${category === cat ? 'bg-primary text-primary-foreground shadow-sm' : 'bg-muted text-muted-foreground hover:text-foreground'}`}
          >
            {cat === 'All' ? getUIText('all', language) : getUIText(cat.toLowerCase(), language)}
          </button>
        ))}
      </div>

      <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4' : 'space-y-3'}>
        {filtered.map(course => {
          const status = statusOf(course.id)
          const pct = coursePercent(course.id)
          const accent = course.category === 'mandatory' ? 'purple' : 'blue'
          const thumbnail = course.thumbnail ?? course.thumbnailsByLanguage?.[language]
          return (
            <div
              key={course.id}
              onClick={() => navigate(`/courses/${course.id}`)}
              className={`bg-card border border-border rounded-[1.5rem] overflow-hidden fl-lift hover:border-foreground/15 cursor-pointer group ${viewMode === 'list' ? 'flex gap-4 p-4' : ''}`}
            >
              <div className={`relative overflow-hidden flex items-center justify-center ${accentClass[accent]} ${viewMode === 'list' ? 'w-32 aspect-video rounded-xl shrink-0' : 'aspect-video'}`}>
                {thumbnail ? (
                  <img src={thumbnail} alt={course.title_en} loading="lazy" decoding="async" className="w-full h-full object-cover object-top" />
                ) : (
                  <BookOpen size={viewMode === 'list' ? 24 : 32} className="opacity-60" />
                )}
                <span className={`absolute bottom-2 left-3 text-[10px] font-bold font-mono-data opacity-70 ${thumbnail ? 'text-white drop-shadow-md' : ''}`}>{course.code}</span>
                {status === 'completed' && (
                  <div className="absolute top-2 right-2"><Badge color="green">✓ {getUIText('completed', language)}</Badge></div>
                )}
                {status === 'in-progress' && (
                  <div className="absolute bottom-2 right-2 w-7 h-7 rounded-full bg-white/90 dark:bg-black/70 backdrop-blur flex items-center justify-center shadow">
                    <Play size={12} className="text-foreground" fill="currentColor" />
                  </div>
                )}
              </div>

              <div className={viewMode === 'list' ? 'flex-1 min-w-0' : 'p-4'}>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <Badge color={accent}>{getUIText(course.category, language)}</Badge>
                  <Badge color="gray">{translateText(course.functionalArea, language)}</Badge>
                </div>
                <h3 className="text-sm font-bold text-foreground leading-snug mb-1 line-clamp-2">
                  {getTranslated(course, 'title', language)}
                </h3>

                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2.5">
                  <Clock size={11} />
                  <span>{course.durationMinutes} mins</span>
                  <span className="opacity-40">·</span>
                  <Target size={11} />
                  <span className="truncate">
                    {course.competencies.map(code => getTranslated(competencyByCode[code], 'name', language)).join(', ')}
                  </span>
                </div>

                {status === 'in-progress' && (
                  <div className="mb-3">
                    <div className="flex justify-between text-xs text-muted-foreground mb-1.5">
                      <span>{getUIText('progress', language)}</span>
                      <span className="font-semibold text-foreground">{pct}%</span>
                    </div>
                    <ProgressBar value={pct} />
                  </div>
                )}

                <button className={`w-full py-2 rounded-full text-xs font-bold transition-colors ${
                  status === 'in-progress' ? 'bg-primary text-primary-foreground hover:opacity-90 shadow-sm' :
                  status === 'completed' ? 'bg-muted text-muted-foreground' :
                  'bg-muted hover:bg-accent hover:text-foreground text-foreground'
                }`}>
                  {status === 'in-progress' ? `${getUIText('continue_learning', language)} →` :
                   status === 'completed' ? <span className="inline-flex items-center gap-1"><CheckCircle size={12} /> {getUIText('review_course', language)}</span> :
                   `${getUIText('start_course', language)} →`}
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
