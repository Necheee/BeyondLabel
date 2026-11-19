import prisma from '../config/db.js';

/**
 * GET /api/categories
 * Query params: space (slug or id)
 */
export async function getCategories(req, res, next) {
  try {
    const { space } = req.query;

    const where = {};
    if (space) {
      // Check if space is a valid UUID or slug
      const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(space);
      if (isUuid) {
        where.spaceId = space;
      } else {
        where.space = {
          slug: space,
        };
      }
    }

    const categories = await prisma.category.findMany({
      where,
      orderBy: { orderIndex: 'asc' },
      include: {
        space: {
          select: {
            id: true,
            slug: true,
            name: true,
          },
        },
        _count: {
          select: {
            articles: {
              where: { isPublished: true },
            },
          },
        },
      },
    });

    const formatted = categories.map((c) => ({
      id: c.id,
      slug: c.slug,
      name: c.name,
      description: c.description,
      orderIndex: c.orderIndex,
      space: c.space,
      articleCount: c._count.articles,
    }));

    return res.status(200).json({
      success: true,
      data: formatted,
    });
  } catch (error) {
    next(error);
  }
}
