create table public.staff_saison (
  id_staff bigint not null,
  annee_saison smallint not null,
  photo text null,
  constraint staff_saison_pkey primary key (id_staff, annee_saison),
  constraint staff_saison_annee_saison_fkey foreign KEY (annee_saison) references saison (annee) on update CASCADE on delete CASCADE,
  constraint staff_saison_id_staff_fkey foreign KEY (id_staff) references staff (id) on update CASCADE on delete CASCADE
) TABLESPACE pg_default;