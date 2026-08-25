import { ListingSchema } from '../src/lib/validation';

describe('Listing Validation Schema', () => {
  const validSaleListing = {
    title: 'Stewart Calculus 9th Edition Hardcover',
    description: 'Clean textbook in like-new condition, no markings or tears.',
    category_id: 'textbooks',
    condition: 'like_new',
    exchange_type: 'sale',
    price: 45,
    campus_location: 'Main Library Entrance',
    images: ['https://example.com/photo1.jpg'],
  };

  it('should accept a valid paid sale listing', () => {
    const result = ListingSchema.safeParse(validSaleListing);
    expect(result.success).toBe(true);
  });

  it('should accept a valid free gift listing with price 0', () => {
    const freeListing = {
      ...validSaleListing,
      exchange_type: 'free',
      price: 0,
    };
    const result = ListingSchema.safeParse(freeListing);
    expect(result.success).toBe(true);
  });

  it('should accept a valid item trade/swap listing with price 0', () => {
    const tradeListing = {
      ...validSaleListing,
      exchange_type: 'trade',
      price: 0,
    };
    const result = ListingSchema.safeParse(tradeListing);
    expect(result.success).toBe(true);
  });

  it('should reject a sale listing with price 0', () => {
    const invalidSale = {
      ...validSaleListing,
      exchange_type: 'sale',
      price: 0,
    };
    const result = ListingSchema.safeParse(invalidSale);
    expect(result.success).toBe(false);
  });

  it('should reject a free listing with price > 0', () => {
    const invalidFree = {
      ...validSaleListing,
      exchange_type: 'free',
      price: 25,
    };
    const result = ListingSchema.safeParse(invalidFree);
    expect(result.success).toBe(false);
  });

  it('should reject listings without any images', () => {
    const noImages = {
      ...validSaleListing,
      images: [],
    };
    const result = ListingSchema.safeParse(noImages);
    expect(result.success).toBe(false);
  });

  it('should reject listings with short title or description', () => {
    const shortTitle = {
      ...validSaleListing,
      title: 'ab',
    };
    expect(ListingSchema.safeParse(shortTitle).success).toBe(false);

    const shortDesc = {
      ...validSaleListing,
      description: 'short',
    };
    expect(ListingSchema.safeParse(shortDesc).success).toBe(false);
  });
});
