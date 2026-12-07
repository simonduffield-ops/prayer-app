var BIBLES = {
    NIV: '78a9f6124f344018-01',
    AMP: 'a81b73293d3080c9-01',
    NLT: 'd6e14a625393b4da-01'
};

var APP_ORIGINS = {
    'https://simonduffield-ops.github.io': true
};

var REFERENCE = /^[1-3]?\s*[A-Za-z]+(?:\s+[A-Za-z]+){0,3}\s+\d{1,3}(?::\d{1,3}(?:\s*[-–]\s*(?:\d{1,3}:)?\d{1,3})?)?$/;
var MAX_VERSES = 20;
var MAX_CHARS = 12000;
var DAILY_LIMIT = 40;
var FUMS_ORIGIN = 'https://fums.api.bible/';
var flights = Object.create(null);

var BOOKS = {
    'genesis': 'GEN', 'gen': 'GEN', 'exodus': 'EXO', 'exod': 'EXO', 'leviticus': 'LEV', 'lev': 'LEV',
    'numbers': 'NUM', 'num': 'NUM', 'deuteronomy': 'DEU', 'deut': 'DEU', 'joshua': 'JOS', 'josh': 'JOS',
    'judges': 'JDG', 'judg': 'JDG', 'ruth': 'RUT', '1 samuel': '1SA', '2 samuel': '2SA',
    '1 kings': '1KI', '2 kings': '2KI', '1 chronicles': '1CH', '2 chronicles': '2CH',
    'ezra': 'EZR', 'nehemiah': 'NEH', 'neh': 'NEH', 'esther': 'EST', 'job': 'JOB',
    'psalm': 'PSA', 'psalms': 'PSA', 'ps': 'PSA', 'proverbs': 'PRO', 'prov': 'PRO',
    'ecclesiastes': 'ECC', 'eccl': 'ECC', 'song of solomon': 'SNG', 'song of songs': 'SNG',
    'isaiah': 'ISA', 'jeremiah': 'JER', 'lamentations': 'LAM', 'ezekiel': 'EZK', 'ezek': 'EZK',
    'daniel': 'DAN', 'hosea': 'HOS', 'joel': 'JOL', 'amos': 'AMO', 'obadiah': 'OBA',
    'jonah': 'JON', 'micah': 'MIC', 'nahum': 'NAM', 'habakkuk': 'HAB', 'zephaniah': 'ZEP',
    'haggai': 'HAG', 'zechariah': 'ZEC', 'zech': 'ZEC', 'malachi': 'MAL',
    'matthew': 'MAT', 'matt': 'MAT', 'mark': 'MRK', 'luke': 'LUK', 'john': 'JHN',
    'acts': 'ACT', 'romans': 'ROM', 'rom': 'ROM', '1 corinthians': '1CO', '2 corinthians': '2CO',
    'galatians': 'GAL', 'gal': 'GAL', 'ephesians': 'EPH', 'philippians': 'PHP', 'phil': 'PHP',
    'colossians': 'COL', 'col': 'COL', '1 thessalonians': '1TH', '2 thessalonians': '2TH',
    '1 timothy': '1TI', '2 timothy': '2TI', 'titus': 'TIT', 'philemon': 'PHM',
    'hebrews': 'HEB', 'james': 'JAS', '1 peter': '1PE', '2 peter': '2PE',
    '1 john': '1JN', '2 john': '2JN', '3 john': '3JN', 'jude': 'JUD',
    'revelation': 'REV', 'revelations': 'REV'
};

function json(body, status, extraHeaders) {
    var headers = { 'content-type': 'application/json; charset=utf-8' };
    if (extraHeaders) {
        Object.keys(extraHeaders).forEach(function(name) {
            headers[name] = extraHeaders[name];
        });
    }
    return new Response(JSON.stringify(body), {
        status: status || 200,
        headers: headers
    });
}

function allowedOrigin(origin) {
    if (!origin) return '';
    if (APP_ORIGINS[origin]) return origin;
    if (/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) return origin;
    return '';
}

function withCors(response, origin, cacheState) {
    var headers = new Headers(response.headers);
    headers.set('access-control-allow-origin', origin);
    headers.set('access-control-allow-methods', 'GET, OPTIONS');
    headers.set('access-control-allow-headers', 'content-type');
    headers.set('vary', 'origin');
    if (cacheState) headers.set('x-lookup-cache', cacheState);
    return new Response(response.body, { status: response.status, headers: headers });
}

function plainText(html) {
    return String(html || '')
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<\/p>/gi, '\n')
        .replace(/<[^>]+>/g, '')
        .replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/&quot;/g, '"')
        .replace(/&#39;|&apos;/g, "'")
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/[ \t]+\n/g, '\n')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
}

function reportFums(meta) {
    if (!meta) return Promise.resolve();
    var url = '';
    if (typeof meta.fums === 'string' && meta.fums.indexOf(FUMS_ORIGIN) === 0) url = meta.fums;
    else if (typeof meta.fumsToken === 'string' && /^[A-Za-z0-9._~:-]+$/.test(meta.fumsToken)) {
        url = FUMS_ORIGIN + 'f3?t=' + encodeURIComponent(meta.fumsToken);
    }
    if (!url) return Promise.resolve();
    return fetch(url).catch(function() {});
}

function parsedReference(reference) {
    var match = reference.match(/^([1-3]?\s*[A-Za-z]+(?:\s+[A-Za-z]+){0,3})\s+(\d{1,3})(?::(\d{1,3})(?:\s*[-–]\s*(\d{1,3})(?::(\d{1,3}))?)?)?$/);
    if (!match) return null;
    var book = BOOKS[match[1].toLowerCase().replace(/\s+/g, ' ').trim()];
    if (!book) return { unknown: true };
    var chapter = Number(match[2]);
    var verse = match[3] ? Number(match[3]) : 0;
    var end = match[4] ? Number(match[4]) : 0;
    var endVerse = match[5] ? Number(match[5]) : 0;
    if (endVerse) return { tooLong: true };
    if (end && (end < verse || end - verse + 1 > MAX_VERSES)) return { tooLong: true };
    var id = book + '.' + chapter;
    if (verse) id += '.' + verse;
    if (end) id += '-' + book + '.' + chapter + '.' + end;
    return { id: id };
}

function readPassage(key, bibleId, id) {
    var endpoint = 'https://rest.api.bible/v1/bibles/' + bibleId + '/passages/' + id +
        '?content-type=text&include-notes=false&include-titles=false&include-chapter-numbers=false&include-verse-numbers=false';
    var controller = typeof AbortController === 'function' ? new AbortController() : null;
    var timer = controller ? setTimeout(function() { controller.abort(); }, 8000) : null;
    return fetch(endpoint, {
        headers: { 'api-key': key },
        signal: controller ? controller.signal : undefined
    }).then(function(response) {
        if (timer) clearTimeout(timer);
        return response.json().then(function(body) {
            return { ok: response.ok, status: response.status, body: body };
        }).catch(function() {
            return { ok: false, status: response.status, body: null };
        });
    }).catch(function() {
        if (timer) clearTimeout(timer);
        return { ok: false, status: 502, body: null };
    });
}

function fetchVersions(key, reference, id) {
    var names = Object.keys(BIBLES);
    return Promise.all(names.map(function(name) {
        return readPassage(key, BIBLES[name], id).then(function(result) {
            result.version = name;
            return result;
        });
    })).then(function(results) {
        var verses = {};
        var copyrights = {};
        var displayRef = reference;
        var denied = false;
        var fums = [];
        var tooLong = false;
        results.forEach(function(result) {
            if (result.body && result.body.meta) fums.push(result.body.meta);
            if (result.status === 401 || result.status === 403) denied = true;
            var data = result.body && result.body.data;
            var content = data && data.content;
            if (!content) return;
            var text = plainText(content);
            if (text.length > MAX_CHARS) tooLong = true;
            verses[result.version] = text;
            if (data.copyright) copyrights[result.version] = data.copyright;
            if (result.version === 'NIV' && data.reference) displayRef = data.reference;
        });
        if (tooLong) {
            return {
                status: 400,
                body: { error: 'That passage is too long. Choose 20 verses or fewer.' },
                fums: fums
            };
        }
        if (!Object.keys(verses).length) {
            return {
                status: denied ? 403 : 404,
                body: {
                    error: denied
                        ? 'Those Bibles are not available on this API.Bible app.'
                        : 'That reference could not be found.'
                },
                fums: fums
            };
        }
        if (!displayRef || displayRef === reference) {
            var any = results.filter(function(result) {
                return result.body && result.body.data && result.body.data.reference;
            })[0];
            if (any) displayRef = any.body.data.reference;
        }
        return {
            status: 200,
            body: { reference: displayRef, verses: verses, copyrights: copyrights },
            fums: fums
        };
    });
}

function cacheRequest(kind, value) {
    return new Request('https://table-bible.table-app.workers.dev/__cache/' + kind + '?' + value);
}

function readCache(reference) {
    return caches.default.match(cacheRequest('passage', encodeURIComponent(reference.toLowerCase()))).then(function(hit) {
        if (!hit) return null;
        return hit.json().then(function(payload) {
            payload.cached = true;
            return payload;
        }).catch(function() { return null; });
    });
}

function writeCache(reference, payload) {
    var maxAge = payload.status === 200 ? 604800 : 86400;
    var response = json(
        { status: payload.status, body: payload.body },
        200,
        { 'cache-control': 'public, max-age=' + maxAge }
    );
    return caches.default.put(
        cacheRequest('passage', encodeURIComponent(reference.toLowerCase())),
        response
    );
}

function allowLookup(request, ctx) {
    var ip = request.headers.get('cf-connecting-ip') || 'local';
    var day = new Date().toISOString().slice(0, 10);
    var key = cacheRequest('rate', encodeURIComponent(day + '/' + ip));
    return caches.default.match(key).then(function(hit) {
        var count = hit ? hit.text() : Promise.resolve('0');
        return Promise.resolve(count).then(function(text) {
            var used = Number(text) || 0;
            if (used >= DAILY_LIMIT) return false;
            var next = new Response(String(used + 1), {
                headers: { 'cache-control': 'public, max-age=86400' }
            });
            ctx.waitUntil(caches.default.put(key, next));
            return true;
        });
    });
}

function loadReference(reference, env, ctx) {
    var key = reference.toLowerCase();
    if (flights[key]) return flights[key];
    var pending = readCache(reference).then(function(hit) {
        if (hit) return hit;
        return fetchVersions(env.API_BIBLE_KEY, reference, parsedReference(reference).id).then(function(payload) {
            payload.fums.forEach(function(meta) {
                ctx.waitUntil(reportFums(meta));
            });
            if (payload.status === 200 || payload.status === 400 || payload.status === 404) {
                ctx.waitUntil(writeCache(reference, payload));
            }
            return payload;
        });
    }).then(function(payload) {
        delete flights[key];
        return payload;
    }, function(error) {
        delete flights[key];
        throw error;
    });
    flights[key] = pending;
    return pending;
}

export default {
    fetch: function(request, env, ctx) {
        var origin = allowedOrigin(request.headers.get('origin'));
        if (request.method === 'OPTIONS') {
            if (!origin) return Promise.resolve(new Response(null, { status: 403 }));
            return Promise.resolve(withCors(new Response(null, { status: 204 }), origin));
        }
        if (!origin) return Promise.resolve(json({ error: 'Verse lookup is not available from this site.' }, 403));
        var url = new URL(request.url);
        if (url.pathname !== '/passage') return Promise.resolve(withCors(json({ error: 'Not found' }, 404), origin));
        var reference = (url.searchParams.get('reference') || '').trim().replace(/\s+/g, ' ');
        if (!REFERENCE.test(reference)) {
            return Promise.resolve(withCors(json({ error: 'Enter a reference such as John 3:16 or Psalm 23:1-3.' }, 400), origin));
        }
        var parsed = parsedReference(reference);
        if (!parsed || parsed.unknown) {
            return Promise.resolve(withCors(json({ error: 'That book was not recognized.' }, 400), origin));
        }
        if (parsed.tooLong) {
            return Promise.resolve(withCors(json({ error: 'Choose 20 verses or fewer in one chapter.' }, 400), origin));
        }
        if (!env.API_BIBLE_KEY) {
            return Promise.resolve(withCors(json({ error: 'Verse lookup is not configured.' }, 500), origin));
        }
        return readCache(reference).then(function(hit) {
            if (hit) return withCors(json(hit.body, hit.status), origin, 'hit');
            return allowLookup(request, ctx).then(function(allowed) {
                if (!allowed) {
                    return withCors(json({ error: 'Too many lookups. Try again tomorrow.' }, 429), origin);
                }
                return loadReference(reference, env, ctx).then(function(payload) {
                    return withCors(json(payload.body, payload.status), origin, payload.cached ? 'hit' : 'miss');
                });
            });
        }).catch(function() {
            return withCors(json({ error: 'Verse lookup failed.' }, 502), origin);
        });
    }
};
