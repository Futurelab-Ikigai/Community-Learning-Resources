-- Trainings are run state by state, so each training records its state
-- (one of the programme states, e.g. Odisha, Andhra Pradesh, Gujarat, Assam).
alter table public.trainings
  add column if not exists state text not null default '';

create index if not exists trainings_state_idx on public.trainings (state);
