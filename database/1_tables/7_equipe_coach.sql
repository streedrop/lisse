create table public.equipe_coach (
  id_equipe bigint not null,
  id_coach bigint not null,
  constraint equipe_coach_pkey primary key (id_equipe, id_coach),
  constraint equipe_coach_id_coach_fkey foreign KEY (id_coach) references coach (id) on update CASCADE on delete CASCADE,
  constraint equipe_coach_id_equipe_fkey foreign KEY (id_equipe) references equipe (id) on update CASCADE on delete CASCADE
) TABLESPACE pg_default;