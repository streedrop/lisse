begin
    update public.impro
    set numero = numero - 1
    where id_match = old.id_match
      and numero > old.numero;

    return old;
end;