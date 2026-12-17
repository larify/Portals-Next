ALTER TABLE `analytics` ADD `route_id` text;--> statement-breakpoint
UPDATE analytics SET route_id = CASE route_type
  WHEN 'proxies' THEN (SELECT id FROM proxies WHERE pathname = analytics.pathname AND created_at <= analytics.visit_at)
  WHEN 'redirects' THEN (SELECT id FROM redirects WHERE pathname = analytics.pathname AND created_at <= analytics.visit_at)
  WHEN 'caches' THEN (SELECT id FROM caches WHERE pathname = analytics.pathname AND created_at <= analytics.visit_at)
  WHEN 'originals' THEN (SELECT id FROM originals WHERE pathname = analytics.pathname AND created_at <= analytics.visit_at)
  WHEN 'subscriptions' THEN (SELECT id FROM subscriptions WHERE pathname = analytics.pathname AND created_at <= analytics.visit_at)
END;--> statement-breakpoint
CREATE INDEX `analytics_route_visit_at_idx` ON `analytics` (`route_type`,`route_id`,`visit_at`);
