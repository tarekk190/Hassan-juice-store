-- Run this in the Supabase SQL editor (Dashboard → SQL Editor → New query)

create table if not exists public.orders (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null references auth.users(id) on delete cascade,
  created_at   timestamptz not null default now(),
  status       text not null default 'pending',
  total        numeric(10,2) not null,
  first_name   text,
  last_name    text,
  address      text,
  constraint orders_status_check check (
    status in ('pending','confirmed','preparing','out_for_delivery','delivered')
  )
);

create table if not exists public.order_items (
  id            uuid primary key default gen_random_uuid(),
  order_id      uuid not null references public.orders(id) on delete cascade,
  product_id    text not null,
  product_name  text not null,
  product_image text,
  size_id       text not null,
  size_label    text not null,
  quantity      integer not null check (quantity > 0),
  unit_price    numeric(10,2) not null
);

alter table public.orders     enable row level security;
alter table public.order_items enable row level security;

create policy "users_select_own_orders" on public.orders
  for select using (auth.uid() = user_id);

create policy "users_insert_own_orders" on public.orders
  for insert with check (auth.uid() = user_id);

create policy "users_select_own_order_items" on public.order_items
  for select using (
    exists (
      select 1 from public.orders
      where public.orders.id = public.order_items.order_id
        and public.orders.user_id = auth.uid()
    )
  );

create policy "users_insert_own_order_items" on public.order_items
  for insert with check (
    exists (
      select 1 from public.orders
      where public.orders.id = public.order_items.order_id
        and public.orders.user_id = auth.uid()
    )
  );
