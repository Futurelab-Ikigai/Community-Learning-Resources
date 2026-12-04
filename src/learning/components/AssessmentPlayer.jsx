// One-question-at-a-time test player used for pre-tests and post-tests.
// Reports the result to the progress store and shows a score summary.

import { useMemo, useState } from 'react'
import { ChevronLeft, CheckCircle, XCircle, RotateCcw, TrendingUp } from 'lucide-react'
import { useLearner } from '../context/LearnerContext'
import { getTranslated, getTranslatedList, getUIText, translateText } from '../lib/i18n'
import { Badge, ProgressBar } from './ui'

export default function AssessmentPlayer({ course, kind, onExit, onFinished }) {
  const { language, recordTestResult, getCourseProgress } = useLearner()
  const assessment = kind === 'pre' ? course.preTest : course.postTest
  const questions = assessment.questions
  const startedAt = useMemo(() => Date.now(), [])

  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState(null)
  const [answers, setAnswers] = useState([])
  const [result, setResult] = useState(null)

  const progress = getCourseProgress(course.id)
  const priorPre = progress.preTest

  const submitAnswer = () => {
    const nextAnswers = [...answers, selected]
    setSelected(null)
    if (index + 1 < questions.length) {
      setAnswers(nextAnswers)
      setIndex(index + 1)
      return
    }
    const correct = nextAnswers.filter((a, i) => a === questions[i].answer).length
    const minutes = Math.max(Math.round((Date.now() - startedAt) / 60000), 1)
    const percent = recordTestResult(course.id, kind, correct, questions.length, minutes)
    setResult({ correct, total: questions.length, percent, answers: nextAnswers })
  }

  const restart = () => {
    setIndex(0)
    setSelected(null)
    setAnswers([])
    setResult(null)
  }

  if (result) {
    const passed = result.percent >= assessment.passPercent
    const improvement = kind === 'post' && priorPre ? result.percent - priorPre.percent : null
    return (
      <div className="max-w-2xl mx-auto space-y-5">
        <div className="bg-card border border-border rounded-2xl p-8 shadow-sm text-center">
          <div className={`w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center ${passed ? 'fl-accent-green' : 'fl-accent-pink'}`}>
            {passed ? <CheckCircle size={30} /> : <XCircle size={30} />}
          </div>
          <h2 className="font-display text-3xl font-bold text-foreground tracking-[-0.03em] mb-1">
            {result.percent}%
          </h2>
          <p className="text-sm text-muted-foreground mb-1">
            {result.correct} {translateText('of', language)} {result.total} {translateText('correct', language)} · {getUIText(kind === 'pre' ? 'pre_test' : 'post_test', language)}
          </p>
          {kind === 'pre' && (
            <p className="text-sm text-foreground mt-3">
              {translateText('This baseline score helps measure how much you learn. Now start the learning modules.', language)}
            </p>
          )}
          {kind === 'post' && passed && (
            <p className="text-sm text-foreground mt-3">{translateText('Well done — you passed the post-test.', language)}</p>
          )}
          {kind === 'post' && !passed && (
            <p className="text-sm text-foreground mt-3">
              {translateText('You need', language)} {assessment.passPercent}% {translateText('to pass. Review the modules and try again — attempts are unlimited.', language)}
            </p>
          )}
          {improvement !== null && (
            <div className="inline-flex items-center gap-2 mt-4 fl-accent-blue px-3.5 py-2 rounded-[1.125rem]">
              <TrendingUp size={14} />
              <span className="text-sm font-semibold">
                {improvement >= 0 ? '+' : ''}{improvement}% {translateText('vs your pre-test', language)}
              </span>
            </div>
          )}

          <div className="flex items-center justify-center gap-2.5 mt-6">
            {kind === 'post' && !passed && (
              <button onClick={restart} className="flex items-center gap-2 px-4 py-2 rounded-full border border-border text-sm font-semibold hover:bg-muted transition-colors">
                <RotateCcw size={13} /> {translateText('Retake', language)}
              </button>
            )}
            <button
              onClick={() => onFinished?.(result)}
              className="px-5 py-2 rounded-full bg-primary text-primary-foreground text-sm font-bold hover:opacity-90 transition-opacity shadow-sm"
            >
              {translateText('Back to Course', language)} →
            </button>
          </div>
        </div>

        {/* Review answers */}
        <div className="space-y-2">
          {questions.map((q, i) => {
            const chosen = result.answers[i]
            const ok = chosen === q.answer
            const options = getTranslatedList(q, 'options', language)
            return (
              <div key={i} className="bg-card border border-border rounded-xl p-4">
                <div className="flex items-start gap-2.5">
                  <div className={`shrink-0 mt-0.5 ${ok ? 'text-foreground' : 'text-red-500'}`}>
                    {ok ? <CheckCircle size={15} /> : <XCircle size={15} />}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-foreground leading-snug">{getTranslated(q, 'q', language)}</p>
                    {!ok && (
                      <p className="text-xs text-muted-foreground mt-1.5">
                        {translateText('Correct answer:', language)} <span className="text-foreground font-medium">{options[q.answer]}</span>
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  const question = questions[index]
  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div className="flex items-center justify-between">
        <button onClick={onExit} className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors font-semibold">
          <ChevronLeft size={16} /> {translateText('Back to Course', language)}
        </button>
        <span className="text-sm text-muted-foreground font-medium">
          {translateText('Question', language)} {index + 1} {translateText('of', language)} {questions.length}
        </span>
      </div>

      <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
        <div className="w-full h-1 bg-muted rounded-full overflow-hidden mb-5">
          <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${((index) / questions.length) * 100}%` }} />
        </div>
        <Badge color={kind === 'pre' ? 'blue' : 'purple'}>
          {getUIText(kind === 'pre' ? 'pre_test' : 'post_test', language)} · {getTranslated(course, 'title', language)}
        </Badge>
        <h2 className="font-display text-lg font-bold text-foreground mt-3 mb-6 leading-snug">
          {getTranslated(question, 'q', language)}
        </h2>
        <div className="space-y-3">
          {getTranslatedList(question, 'options', language).map((opt, i) => (
            <button
              key={i}
              onClick={() => setSelected(i)}
              className={`w-full text-left p-4 rounded-xl border-2 transition-all text-sm leading-relaxed ${
                selected === i ? 'border-primary bg-accent/60' : 'border-border hover:border-primary/30 hover:bg-muted/40'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-6 h-6 rounded-full border-2 shrink-0 flex items-center justify-center text-xs font-bold mt-0.5 transition-colors ${
                  selected === i ? 'border-primary bg-primary text-primary-foreground' : 'border-border text-muted-foreground'
                }`}>
                  {['A', 'B', 'C', 'D'][i]}
                </div>
                <span className="text-foreground">{opt}</span>
              </div>
            </button>
          ))}
        </div>
        <div className="flex items-center justify-end mt-6">
          <button
            onClick={submitAnswer}
            disabled={selected === null}
            className="px-6 py-2 rounded-full bg-primary text-primary-foreground text-sm font-bold hover:opacity-90 transition-opacity disabled:opacity-40 shadow-sm"
          >
            {index + 1 === questions.length ? translateText('Finish', language) : `${translateText('Next Question', language)} →`}
          </button>
        </div>
      </div>
    </div>
  )
}
