insert into public.students (
  id, classroom_id, name, registration, status, birth_date, created_at, updated_at
)
values
  ('1f4c8e2a-3b7d-4a91-8c4e-9d2f5a6b1001', '6a4e2c10-8f3b-4d1a-9b2e-1c5f7a8d9e01', 'Ana Clara Nogueira', '20260101', 'active', '2014-03-18', '2026-02-02T11:00:00Z', '2026-02-02T11:00:00Z'),
  ('2a5d9f3b-4c8e-4b02-9d5f-ae306b7c1002', '6a4e2c10-8f3b-4d1a-9b2e-1c5f7a8d9e01', 'Bruno Henrique Almeida', '20260102', 'active', '2014-07-04', '2026-02-02T11:05:00Z', '2026-02-02T11:05:00Z'),
  ('3b6ea04c-5d9f-4c13-ae60-bf417c8d1003', '6a4e2c10-8f3b-4d1a-9b2e-1c5f7a8d9e01', 'Camila Vitória Ribeiro', '20260103', 'active', '2014-11-22', '2026-02-02T11:10:00Z', '2026-02-02T11:10:00Z'),
  ('4c7fb15d-6ea0-4d24-bf71-c0528d9e1004', '6a4e2c10-8f3b-4d1a-9b2e-1c5f7a8d9e01', 'Daniel Augusto Pereira', '20260104', 'inactive', '2014-01-09', '2026-02-02T11:15:00Z', '2026-03-10T14:20:00Z'),
  ('5d80c26e-7fb1-4e35-8082-d1639eaf1005', '6a4e2c10-8f3b-4d1a-9b2e-1c5f7a8d9e01', 'Eduarda Sophia Mendes', '20260105', 'active', null, '2026-02-02T11:20:00Z', '2026-02-02T11:20:00Z'),
  ('6e91d37f-80c2-4f46-9193-e274afb01006', '7b5f3d21-9a4c-4e2b-8c3f-2d6a8b9e0f02', 'Felipe Gabriel Costa', '20260201', 'transferred', '2013-05-30', '2026-02-03T13:00:00Z', '2026-04-01T16:45:00Z'),
  ('7fa2e480-91d3-4057-a2a4-f385b0c11007', '7b5f3d21-9a4c-4e2b-8c3f-2d6a8b9e0f02', 'Gabriela Cristina Martins', '20260202', 'active', '2013-08-14', '2026-02-03T13:05:00Z', '2026-02-03T13:05:00Z'),
  ('80b3f591-a2e4-4168-b3b5-0496c1d21008', '7b5f3d21-9a4c-4e2b-8c3f-2d6a8b9e0f02', 'Heitor Lucas Carvalho', '20260203', 'active', '2013-02-27', '2026-02-03T13:10:00Z', '2026-02-03T13:10:00Z'),
  ('91c406a2-b3f5-4279-84c6-15a7d2e31009', '7b5f3d21-9a4c-4e2b-8c3f-2d6a8b9e0f02', 'Isabela Fernanda Rodrigues', '20260204', 'active', '2013-10-05', '2026-02-03T13:15:00Z', '2026-02-03T13:15:00Z'),
  ('a2d517b3-c406-438a-95d7-26b8e3f41010', '7b5f3d21-9a4c-4e2b-8c3f-2d6a8b9e0f02', 'João Pedro Oliveira Cavalcanti', '20260205', 'inactive', null, '2026-02-03T13:20:00Z', '2026-03-22T09:30:00Z'),
  ('b3e628c4-d517-449b-a6e8-37c9f4051011', '8c6a4e32-ab5d-4f3c-ad40-3e7b9c0f1a03', 'Larissa Beatriz Santana', '20260301', 'active', '2012-06-19', '2026-02-04T10:00:00Z', '2026-02-04T10:00:00Z'),
  ('c4f739d5-e628-45ac-b7f9-48da05161012', '8c6a4e32-ab5d-4f3c-ad40-3e7b9c0f1a03', 'Matheus Vinícius Barbosa', '20260302', 'active', '2012-09-11', '2026-02-04T10:05:00Z', '2026-02-04T10:05:00Z'),
  ('d5084ae6-f739-46bd-880a-59eb16271013', '8c6a4e32-ab5d-4f3c-ad40-3e7b9c0f1a03', 'Natália Helena Duarte', '20260303', 'transferred', '2012-12-03', '2026-02-04T10:10:00Z', '2026-04-15T15:10:00Z'),
  ('e6195bf7-084a-47ce-991b-6afc27381014', '8c6a4e32-ab5d-4f3c-ad40-3e7b9c0f1a03', 'Otávio Rafael Teixeira', '20260304', 'active', '2012-04-25', '2026-02-04T10:15:00Z', '2026-02-04T10:15:00Z'),
  ('f72a6c08-195b-48df-aa2c-7b0d38491015', '8c6a4e32-ab5d-4f3c-ad40-3e7b9c0f1a03', 'Rafaela Vitória Vasconcelos', '20260305', 'inactive', null, '2026-02-04T10:20:00Z', '2026-03-28T17:00:00Z')
on conflict (registration) do update set
  classroom_id = excluded.classroom_id,
  name = excluded.name,
  status = excluded.status,
  birth_date = excluded.birth_date,
  updated_at = excluded.updated_at;
