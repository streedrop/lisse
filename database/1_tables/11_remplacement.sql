create table public.remplacement (
  id_match bigint not null,
  id_interprete bigint not null,
  id_equipe bigint not null,
  constraint remplacement_pkey primary key (id_match, id_interprete),
  constraint remplacement_id_equipe_fkey foreign KEY (id_equipe) references equipe (id) on update CASCADE on delete set null,
  constraint remplacement_id_interprete_fkey foreign KEY (id_interprete) references interprete (id) on update CASCADE on delete CASCADE,
  constraint remplacement_id_match_fkey foreign KEY (id_match) references match (id) on update CASCADE on delete CASCADE
) TABLESPACE pg_default;