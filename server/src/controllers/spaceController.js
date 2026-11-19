import prisma from '../config/db.js';

/**
 * GET /api/spaces
 */
export async function getSpaces(req, res, next) {
  try {
    const spaces = await prisma.space.findMany({
      where: { isActive: true },
      orderBy: { orderIndex: 'asc' },
      include: {
        categories: {
          select: {
            id: true,
            slug: true,
            name: true,
            description: true,
            _count: {
              select: {
                articles: { where: { isPublished: true } },
              },
            },
          },
          orderBy: { orderIndex: 'asc' },
        },
        _count: {
          select: {
            articles: { where: { isPublished: true } },
            activities: { where: { isPublished: true } },
          },
        },
      },
    });

    const formatted = spaces.map((s) => ({
      id: s.id,
      slug: s.slug,
      name: s.name,
      tagline: s.tagline,
      description: s.description,
      orderIndex: s.orderIndex,
      articleCount: s._count.articles,
      activityCount: s._count.activities,
      categories: s.categories.map((c) => ({
        id: c.id,
        slug: c.slug,
        name: c.name,
        description: c.description,
        articleCount: c._count.articles,
      })),
    }));

    return res.status(200).json({
      success: true,
      data: formatted,
    });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/spaces/:slug
 */
export async function getSpaceBySlug(req, res, next) {
  try {
    const { slug } = req.params;

    const space = await prisma.space.findUnique({
      where: { slug },
      include: {
        categories: {
          select: {
            id: true,
            slug: true,
            name: true,
            description: true,
            _count: {
              select: {
                articles: { where: { isPublished: true } },
              },
            },
          },
          orderBy: { orderIndex: 'asc' },
        },
        _count: {
          select: {
            articles: { where: { isPublished: true } },
            activities: { where: { isPublished: true } },
          },
        },
      },
    });

    if (!space || !space.isActive) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'SPACE_NOT_FOUND',
          message: `No active space found with slug: ${slug}`,
        },
      });
    }

    return res.status(200).json({
      success: true,
      data: {
        id: space.id,
        slug: space.slug,
        name: space.name,
        tagline: space.tagline,
        description: space.description,
        orderIndex: space.orderIndex,
        articleCount: space._count.articles,
        activityCount: space._count.activities,
        categories: space.categories.map((c) => ({
          id: c.id,
          slug: c.slug,
          name: c.name,
          description: c.description,
          articleCount: c._count.articles,
        })),
      },
    });
  } catch (error) {
    next(error);
  }
}
