-- =========================================================
-- RExchange Seed Data
-- =========================================================

-- 1. Insert Approved University Domains
insert into public.allowed_email_domains (domain, college_name, is_active) values
('stanford.edu', 'Stanford University', true),
('mit.edu', 'Massachusetts Institute of Technology', true),
('berkeley.edu', 'UC Berkeley', true),
('harvard.edu', 'Harvard University', true),
('nyu.edu', 'New York University', true),
('columbia.edu', 'Columbia University', true),
('ucla.edu', 'UCLA', true),
('utexas.edu', 'UT Austin', true),
('umich.edu', 'University of Michigan', true),
('cornell.edu', 'Cornell University', true),
('ox.ac.uk', 'University of Oxford', true),
('cam.ac.uk', 'University of Cambridge', true),
('iitb.ac.in', 'IIT Bombay', true),
('iitd.ac.in', 'IIT Delhi', true),
('edu', 'Universal Verified College (.edu)', true)
on conflict (domain) do update set college_name = excluded.college_name;

-- 2. Insert Categories
insert into public.categories (id, name, icon, description, display_order) values
('textbooks', 'Textbooks', 'menu_book', 'Required reading, reference books, study guides', 1),
('electronics', 'Electronics', 'devices', 'Laptops, headphones, chargers, calculators, monitors', 2),
('notes', 'Notes & Study Materials', 'edit_document', 'Handwritten lecture notes, cheatsheets, flashcards', 3),
('tickets', 'Event Tickets', 'local_activity', 'Campus concerts, games, hackathons, guest lectures', 4),
('skills', 'Skills & Services', 'handshake', 'Peer tutoring, resume review, photo shoots, coding help', 5),
('dorm-essentials', 'Dorm & Living', 'bed', 'Mini-fridges, desk lamps, organizers, fairy lights', 6),
('free-finds', 'Free Finds', 'volunteer_activism', 'Items given away with zero cost to reduce waste', 7),
('opportunities', 'Opportunities', 'work', 'Research assistantships, study groups, project collabs', 8)
on conflict (id) do update set name = excluded.name, icon = excluded.icon, description = excluded.description, display_order = excluded.display_order;
