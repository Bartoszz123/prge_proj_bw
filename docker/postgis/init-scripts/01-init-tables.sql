-- auto-generated definition
create table users
(
    id       smallserial
        constraint users_pk
            primary key,
    name     text,
    posts    integer,
    location text not null
);

alter table users
    owner to prge;

