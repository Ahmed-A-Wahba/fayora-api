using System.Text.Json;
using Fayora.Api.Domain;
using Fayora.Api.Infrastructure.Database;

namespace Fayora.Api.Infrastructure.Seeding;

public static class DataSeeder
{
    public static async Task SeedDataAsync(FayoraDbContext context)
    {
        if (context.Trips.Any())
        {
            return;
        }

        var trips = new List<Trip>
        {
            new Trip
            {
                Id = "tunis-village",
                Title = "رحلة واحة الاسترخاء في قرية تونس",
                Location = "قرية تونس، بحيرة قارون",
                Duration = "يوم واحد",
                PriceEgp = 2500,
                PriceUsd = 35,
                Category = "day-trip",
                CardImage = "images/tunis_village_card-e8d057.png",
                FavImage = "images/tunis_village_hero-442b42.png",
                Tag = "مختارة",
                TagColor = "gray",
                OrganizerName = "ليلى",
                OrganizerAvatar = "images/layla_guide-56586a.png",
                OrganizerBadge = "منظم متميز",
                Description = "استمتع بتجربة فريدة في قلب قرية تونس بالفيوم، حيث تلتقي العمارة الريفية الأصيلة بالمناظر الخلابة لبحيرة قارون. تم تصميم هذه الرحلة لتمنحك الصفاء والهدوء بعيداً عن صخب المدينة. ستكتشف جمال الفخار اليدوي، وتستمتع بوجبات ريفية طازجة، وتقيم في منزل ريفي يجمع بين الأصالة والراحة الحديثة.",
                FeaturesJson = JsonSerializer.Serialize(new[] { "واي فاي سريع", "حمام سباحة خاص", "وجبات ريفية جاهزة", "تكييف هواء" }),
                ReviewsCount = 148,
                Rating = 4.9
            },
            new Trip
            {
                Id = "wadi-el-hitan",
                Title = "رحلة عبر الزمن في وادي الحيتان",
                Location = "وادي الحيتان، موقع اليونسكو",
                Duration = "يومان",
                PriceEgp = 850,
                PriceUsd = 90,
                Category = "multi-day",
                CardImage = "images/wadi_el_hitan_card-6f6f9a.png",
                FavImage = "images/wadi_el_hitan-56586a.png",
                Tag = "الأكثر طلباً",
                TagColor = "blue",
                OrganizerName = "أحمد",
                OrganizerAvatar = "images/layla_guide-56586a.png",
                OrganizerBadge = "مرشد جيولوجي محترف",
                Description = "رحلة سفاري وتخييم استثنائية في وادي الحيتان، محمية اليونسكو الطبيعية بالفيوم. سنستكشف هياكل الحيتان المتحجرة التي تعود لملايين السنين، ونسير بين تشكيلات الصخور الصحراوية الفريدة، ثم نقضي ليلة تحت سماء مرصعة بالنجوم اللامعة في تجربة تخييم بدوية أصيلة تشمل وجبات مشوية على الحطب.",
                FeaturesJson = JsonSerializer.Serialize(new[] { "خيام تخييم مجهزة", "وجبات بدوية تقليدية", "مرشد سياحي مختص", "انتقالات دفع رباعي" }),
                ReviewsCount = 96,
                Rating = 4.8
            },
            new Trip
            {
                Id = "magic-lake",
                Title = "سفاري ومغامرات بحيرة السحر",
                Location = "وادي الريان، الفيوم",
                Duration = "يوم واحد",
                PriceEgp = 1200,
                PriceUsd = 45,
                Category = "day-trip",
                CardImage = "images/magic_lake_card-e8d057.png",
                FavImage = "images/magic_lake-56586a.png",
                Tag = "شائع",
                TagColor = "gold",
                OrganizerName = "كريم",
                OrganizerAvatar = "images/layla_guide-56586a.png",
                OrganizerBadge = "قائد مغامرات",
                Description = "انضم إلينا في سفاري إثارة وتشويق إلى بحيرة السحر الخلابة المحاطة بالكثبان الرملية الذهبية في وادي الريان. تتضمن الرحلة التزلج على الرمال (Sandboarding)، ركوب سيارات الدفع الرباعي المثيرة، السباحة في البحيرة، والجلوس حول نار المخيم لشرب الشاي البدوي والاستمتاع بغروب الشمس الساحر.",
                FeaturesJson = JsonSerializer.Serialize(new[] { "أدوات التزلج على الرمال", "سيارات دفع رباعي", "شاي بدوي وضيافة", "تصوير فوتوغرافي" }),
                ReviewsCount = 215,
                Rating = 4.9
            },
            new Trip
            {
                Id = "qarun-lake",
                Title = "غروب الشمس في بحيرة قارون",
                Location = "بحيرة قارون، الفيوم",
                Duration = "يوم واحد",
                PriceEgp = 600,
                PriceUsd = 25,
                Category = "day-trip",
                CardImage = "images/qarun_lake-56586a.png",
                FavImage = "images/qarun_lake-56586a.png",
                Tag = "هدوء ورخاء",
                TagColor = "gray",
                OrganizerName = "ياسمين",
                OrganizerAvatar = "images/layla_guide-56586a.png",
                OrganizerBadge = "منسق رحلات هادئة",
                Description = "جولة استرخاء مثالية على ضفاف بحيرة قارون التاريخية. تشمل جولة بالقارب الفلوكة التقليدي وقت الغروب لالتقاط أجمل الصور الساحرة، يتبعها عشاء سمك طازج في أحد المطاعم المطلة على البحيرة مع أجواء ريفية شرقية دافئة.",
                FeaturesJson = JsonSerializer.Serialize(new[] { "جولة فلوكة خاصة", "عشاء مأكولات بحرية", "جلسة ريفية على البحيرة", "انتقالات مريحة" }),
                ReviewsCount = 74,
                Rating = 4.7
            }
        };

        await context.Trips.AddRangeAsync(trips);
        await context.SaveChangesAsync();
    }
}
