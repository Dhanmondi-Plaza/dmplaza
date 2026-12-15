create table os_api.bio_feature (
 brand text primary key, action text not null, campaign text not null,
 updated_at timestamptz not null default now()
);
create table os_api.bio_delivery (
 id uuid primary key default gen_random_uuid(), brand text not null, platform text not null,
 campaign text not null, action text not null, created_at timestamptz not null default now()
);
create index bio_delivery_time on os_api.bio_delivery(created_at desc);
alter table os_api.bio_feature enable row level security;
alter table os_api.bio_delivery enable row level security;
revoke all on os_api.bio_feature,os_api.bio_delivery from public,anon,authenticated;
grant select,insert,update on os_api.bio_feature to service_role;
grant select,insert on os_api.bio_delivery to service_role;
notify pgrst,'reload schema';