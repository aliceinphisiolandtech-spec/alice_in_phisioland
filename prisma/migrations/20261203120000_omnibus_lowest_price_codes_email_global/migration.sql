-- Omnibus: najniższa cena z 30 dni przed obniżką także dla kodów rabatowych,
-- zniżek dla wybranych osób i jako wartość globalna w ustawieniach cen.
-- Migracja addytywna — trzy opcjonalne kolumny, istniejące dane bez zmian.

ALTER TABLE "DiscountCode" ADD COLUMN "lowestPrice30dGrosze" INTEGER;
ALTER TABLE "EmailDiscount" ADD COLUMN "lowestPrice30dGrosze" INTEGER;
ALTER TABLE "PricingSettings" ADD COLUMN "lowestPrice30dGrosze" INTEGER;
