# Tablo şeması önerisi — Seelab (TASLAK)

**Durum:** Öneri. Veritabanına **hiçbir şey uygulanmadı**. Uygulamak için kullanıcı onayı gerekir.

## Ön koşul

`user_id` alanları `auth.users` tablosuna bağlanır. Supabase Auth henüz kurulmadığı için
bu tablolar onay sonrası ve Auth kurulumuyla birlikte oluşturulmalıdır.

## Tablolar

### profiles
| Kolon | Tip | Not |
|---|---|---|
| id | uuid, PK | `auth.users.id` ile aynı |
| display_name | text | |
| lang | text | `tr` veya `de` veya `en`, varsayılan `de` (öneri, onay gerekli) |
| created_at | timestamptz | default `now()` |

### scripts
| Kolon | Tip | Not |
|---|---|---|
| id | uuid, PK | default `gen_random_uuid()` |
| user_id | uuid, FK → auth.users | zorunlu |
| title | text | zorunlu |
| hook | text | |
| body | text | |
| cta | text | |
| lang | text | |
| created_at, updated_at | timestamptz | |

### actors
| Kolon | Tip | Not |
|---|---|---|
| id | uuid, PK | |
| user_id | uuid, FK, nullable | `null` = ortak katalog (demo aktörler), dolu = kullanıcıya ait |
| name | text | |
| persona | text | |
| language | text | |
| created_at | timestamptz | |

### videos
| Kolon | Tip | Not |
|---|---|---|
| id | uuid, PK | |
| user_id | uuid, FK → auth.users | zorunlu |
| script_id | uuid, FK → scripts | `on delete cascade` |
| actor_id | uuid, FK → actors | |
| status | text | `queued`, `rendering`, `ready`, `failed` (CHECK constraint) |
| provider_job_id | text | Kie.ai iş kimliği; yalnızca sunucu okur |
| video_url | text | |
| created_at, updated_at | timestamptz | |

## RLS politikaları (her tabloda RLS açık)

- **scripts, videos, profiles:** `select`, `insert`, `update`, `delete` yalnızca `user_id = auth.uid()` (profiles için `id = auth.uid()`).
- **actors:** `select` → `user_id is null or user_id = auth.uid()`. `insert`/`update`/`delete` → yalnızca `user_id = auth.uid()`.
- Hiçbir tabloda anonim (`anon`) rol için yazma izni yok.
- `provider_job_id` ve `video_url` kolonları yazma politikasıyla istemciden değiştirilemez olmalı. Bu kolonlar için yalnızca sunucu (service role) yazabilir. Öneri: videos güncellemesi için ayrı bir sunucu route'u.

## İndeksler

- `scripts(user_id)`, `videos(user_id)`, `videos(script_id)`, `actors(user_id)`.

## Açık sorular (onay öncesi)

1. Dil varsayılanı: `de` mi, `tr` mı?
2. Demo aktörler `actors` tablosuna (user_id = null) seed edilsin mi, yoksa kod tarafında mı kalsın?
3. Video dosyaları için Supabase Storage bucket kullanılsın mı? (ayrı onay gerekir)
4. Veri saklama süresi ve silme talebi (DSGVO) politikası nasıl olacak?

## Uygulama adımları (onay sonrası)

1. Auth kurulumu (`auth.users` hazır olmalı).
2. Tablo ve RLS SQL'i — ayrı bir `supabase/migrations` dosyası olarak kaydedilip gözden geçirilir, sonra çalıştırılır.
3. Her politika için test: kendi satırını okuma/yazma ✔, başkasının satırına erişim ✘.
