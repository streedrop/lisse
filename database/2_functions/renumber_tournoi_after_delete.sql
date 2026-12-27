begin
    update public.tournoi
    set numero = numero - 1
    where annee_saison = old.annee_saison
      and numero > old.numero;

    return old;
end;