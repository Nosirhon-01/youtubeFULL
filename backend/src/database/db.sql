create table users (
    id serial primary key,
    name varchar(100),
    password varchar(100),
    avatar text
);

create table files (
    id serial,
    user_id serial references users(id) not null,
    title varchar(100) not null,
    file_name varchar(100) not null,
    size int not null,
    create_at date not null
);

drop table files
