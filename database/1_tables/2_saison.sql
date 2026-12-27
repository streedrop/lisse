create table public.saison (
  annee smallint not null,
  constraint saison_pkey primary key (annee)
) TABLESPACE pg_default;