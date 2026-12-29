create table public.presence (
  id_match bigint not null,
  id_interprete bigint not null,
  constraint presence_pkey primary key (id_match, id_interprete),
  constraint presence_id_interprete_fkey foreign KEY (id_interprete) references interprete (id) on update CASCADE on delete CASCADE,
  constraint presence_id_match_fkey foreign KEY (id_match) references match (id) on update CASCADE on delete CASCADE
) TABLESPACE pg_default;